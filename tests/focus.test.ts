import { describe, expect, it } from "vitest";
import { FOCUS_CONFIG, PHONE_CONFIG, acknowledge, dismissPhone, newPhoneWatch, phoneScore, phoneStep, headPose, isLooking, newTracker, step, type Point, type Pose, type Tracker } from "@/lib/focus";

/** A fake face: only the five landmarks the helper reads, nose placed at (nx, ny). */
function face(nx: number, ny: number): Point[] {
  const lm: Point[] = Array.from({ length: 300 }, () => ({ x: 0, y: 0 }));
  lm[1] = { x: nx, y: ny };
  lm[33] = { x: 0.4, y: 0.4 };
  lm[263] = { x: 0.6, y: 0.4 };
  lm[10] = { x: 0.5, y: 0.3 };
  lm[152] = { x: 0.5, y: 0.7 };
  return lm;
}
const FORWARD: Pose = { yaw: 0.5, pitch: 0.5 };
const TURNED: Pose = { yaw: 0.9, pitch: 0.5 };

function calibrated(): Tracker {
  let t = newTracker();
  for (let i = 0; i < FOCUS_CONFIG.calibrationSamples; i++) t = step(t, i * 200, FORWARD);
  return t;
}

describe("headPose", () => {
  it("reads where the nose sits between the eyes and between forehead and chin", () => {
    const forward = headPose(face(0.5, 0.5));
    expect(forward?.yaw).toBeCloseTo(0.5);
    expect(forward?.pitch).toBeCloseTo(0.5);
    const turned = headPose(face(0.58, 0.5));
    expect(turned?.yaw).toBeCloseTo(0.9);
  });
  it("returns null without a usable face", () => {
    expect(headPose(undefined)).toBeNull();
    expect(headPose([])).toBeNull();
  });
});

describe("focus tracker", () => {
  it("calibrates on the learner's own position first, ignoring frames with no face", () => {
    let t = newTracker();
    t = step(t, 0, null);
    expect(t.state).toBe("calibrating");
    t = calibrated();
    expect(t.state).toBe("focused");
    expect(t.baseline).toEqual(FORWARD);
  });

  it("ignores short glances away", () => {
    let t = calibrated();
    t = step(t, 10_000, TURNED);
    t = step(t, 13_000, TURNED);
    expect(t.state).toBe("focused");
    t = step(t, 13_200, FORWARD);
    expect(t.state).toBe("focused");
    expect(t.returns).toBe(0);
  });

  it("nudges after a long look away, then counts the return", () => {
    let t = calibrated();
    t = step(t, 10_000, TURNED);
    t = step(t, 10_000 + FOCUS_CONFIG.driftMs, TURNED);
    expect(t.state).toBe("drifting");
    t = step(t, 10_000 + FOCUS_CONFIG.awayMs, null);
    expect(t.state).toBe("away");
    t = step(t, 30_000, FORWARD);
    expect(t.state).toBe("focused");
    expect(t.returns).toBe(1);
  });

  it("treats I'm here as coming back", () => {
    let t = calibrated();
    t = step(t, 0, null);
    t = step(t, FOCUS_CONFIG.driftMs, null);
    expect(acknowledge(t)).toMatchObject({ state: "focused", returns: 1, offSince: null });
    expect(acknowledge(calibrated()).returns).toBe(0);
  });

  it("allows small head movement around the baseline", () => {
    expect(isLooking({ yaw: 0.6, pitch: 0.55 }, FORWARD)).toBe(true);
    expect(isLooking({ yaw: 0.5, pitch: 0.75 }, FORWARD)).toBe(false);
    expect(isLooking(null, FORWARD)).toBe(false);
  });
});

describe("phone watch", () => {
  const det = (name: string, score: number) => [{ categories: [{ categoryName: name, score }] }];
  const feed = (scores: number[], w = newPhoneWatch()) => scores.reduce((acc, sc) => phoneStep(acc, sc), w);

  it("reads only cell phone scores from detections", () => {
    expect(phoneScore(det("cell phone", 0.7))).toBe(0.7);
    expect(phoneScore(det("cup", 0.9))).toBe(0);
    expect(phoneScore([])).toBe(0);
  });

  it("shows after a few checks with a phone, even when the detector flickers", () => {
    expect(feed([0.8, 0.8]).out).toBe(false);
    expect(feed([0.8, 0.8, 0.8]).out).toBe(true);
    expect(feed([0.8, 0.2, 0.8, 0.7, 0.9]).out).toBe(true);
  });

  it("ignores a phone that only flashes past, or weak guesses", () => {
    expect(feed([0.8, 0.1, 0.1, 0.8, 0.1]).out).toBe(false);
    expect(feed([0.35, 0.35, 0.35, 0.35, 0.35]).out).toBe(false);
  });

  it("holds the reminder on weaker scores, then clears once the phone is put away", () => {
    let w = feed([0.8, 0.8, 0.8]);
    w = feed([0.35, 0.35], w);
    expect(w.out).toBe(true);
    w = feed([0, 0, 0, 0, 0], w);
    expect(w).toEqual(newPhoneWatch());
  });

  it("clears on Putting it away", () => {
    expect(dismissPhone(feed([0.9, 0.9, 0.9]))).toEqual(newPhoneWatch());
    expect(PHONE_CONFIG.minScore).toBeGreaterThan(PHONE_CONFIG.keepScore);
  });
});

describe("timing", () => {
  it("nudges at 10 seconds", () => {
    expect(FOCUS_CONFIG.driftMs).toBe(10_000);
  });
});

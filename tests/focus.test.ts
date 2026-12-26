import { describe, expect, it } from "vitest";
import { FOCUS_CONFIG, acknowledge, headPose, isLooking, newTracker, step, type Point, type Pose, type Tracker } from "@/lib/focus";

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

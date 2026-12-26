/**
 * Focus helper logic: turn face landmarks into "looking at the screen or not", then into a
 * calm state machine. Pure and tested; the camera code in FocusHelper only feeds it samples.
 *
 * It calibrates to each learner (their normal head position in the first second or two),
 * ignores short glances, and is lenient about looking down, because maths is often done on paper.
 */

export interface Point { x: number; y: number }
/** Head direction as ratios of face measurements. Compared only with the learner's own baseline. */
export interface Pose { yaw: number; pitch: number }

/** MediaPipe face mesh landmark indices used here. */
export const LANDMARK = { noseTip: 1, eyeOuterA: 33, eyeOuterB: 263, chin: 152, forehead: 10 } as const;

/**
 * yaw: where the nose sits between the outer eye corners (about 0.5 facing forward).
 * pitch: where the nose sits between forehead and chin (changes when nodding up or down).
 */
export function headPose(lm: readonly Point[] | undefined): Pose | null {
  if (!lm) return null;
  const n = lm[LANDMARK.noseTip];
  const a = lm[LANDMARK.eyeOuterA];
  const b = lm[LANDMARK.eyeOuterB];
  const c = lm[LANDMARK.chin];
  const f = lm[LANDMARK.forehead];
  if (!n || !a || !b || !c || !f) return null;
  const span = b.x - a.x;
  const height = c.y - f.y;
  if (Math.abs(span) < 1e-6 || height < 1e-6) return null;
  return { yaw: (n.x - a.x) / span, pitch: (n.y - f.y) / height };
}

export const average = (poses: readonly Pose[]): Pose => ({
  yaw: poses.reduce((s, p) => s + p.yaw, 0) / poses.length,
  pitch: poses.reduce((s, p) => s + p.pitch, 0) / poses.length,
});

export interface FocusConfig {
  /** Samples with a face needed to learn the learner's normal position. */
  calibrationSamples: number;
  /** How far from their normal position still counts as looking at the screen. */
  maxYaw: number;
  maxPitch: number;
  /** Looking away this long is "drifting": the gentle nudge and chime. */
  driftMs: number;
  /** Looking away this long is "away": one more reminder. */
  awayMs: number;
}

export const FOCUS_CONFIG: FocusConfig = { calibrationSamples: 8, maxYaw: 0.18, maxPitch: 0.14, driftMs: 10_000, awayMs: 20_000 };

export type FocusState = "calibrating" | "focused" | "drifting" | "away";

export interface Tracker {
  state: FocusState;
  baseline: Pose | null;
  calibration: Pose[];
  /** When the learner last stopped looking at the screen, or null while looking. */
  offSince: number | null;
  /** Times they came back after a nudge: shown as encouragement, never as a score against them. */
  returns: number;
}

export const newTracker = (): Tracker => ({ state: "calibrating", baseline: null, calibration: [], offSince: null, returns: 0 });

export function isLooking(pose: Pose | null, baseline: Pose, cfg: FocusConfig = FOCUS_CONFIG) {
  return !!pose && Math.abs(pose.yaw - baseline.yaw) <= cfg.maxYaw && Math.abs(pose.pitch - baseline.pitch) <= cfg.maxPitch;
}

/** Feed one sample (time in ms, pose or null when no face is seen). */
export function step(t: Tracker, time: number, pose: Pose | null, cfg: FocusConfig = FOCUS_CONFIG): Tracker {
  if (t.state === "calibrating" || !t.baseline) {
    if (!pose) return t;
    const calibration = [...t.calibration, pose];
    if (calibration.length < cfg.calibrationSamples) return { ...t, calibration };
    return { ...t, calibration: [], baseline: average(calibration), state: "focused", offSince: null };
  }
  if (isLooking(pose, t.baseline, cfg)) {
    const cameBack = t.state === "drifting" || t.state === "away";
    return { ...t, state: "focused", offSince: null, returns: t.returns + (cameBack ? 1 : 0) };
  }
  const offSince = t.offSince ?? time;
  const off = time - offSince;
  const state: FocusState = off >= cfg.awayMs ? "away" : off >= cfg.driftMs ? "drifting" : "focused";
  return { ...t, offSince, state };
}

/** The learner pressed "I'm here": treat it as coming back. */
export const acknowledge = (t: Tracker): Tracker =>
  t.state === "drifting" || t.state === "away" ? { ...t, state: "focused", offSince: null, returns: t.returns + 1 } : t;

/* ---------- Phone watch: the object detector reports whether a phone is in view ---------- */

/*
 * Detectors flicker: a phone can score 0.7 in one frame and 0.2 in the next. So instead of
 * needing an unbroken run, this keeps an evidence count. Each check that sees a phone adds 1,
 * each check that does not takes 1 away. The reminder shows at `showAt` and stays until the
 * count falls back to 0 (hysteresis), with a lower score needed to keep it than to start it.
 * Tuned on test photos: EfficientDet-Lite2 found 7 of 9 phones at 0.4 or more, and no phone-free photo
 * scored above 0.17 except one with a camera held up.
 */
export interface PhoneConfig {
  /** Detector score needed to count as a phone. */
  minScore: number;
  /** Lower score that still counts once the reminder is showing. */
  keepScore: number;
  /** Checks with a phone needed before the reminder (checks run about once a second). */
  showAt: number;
  /** Most evidence kept, so a phone put away clears within a few seconds. */
  maxEvidence: number;
}

export const PHONE_CONFIG: PhoneConfig = { minScore: 0.4, keepScore: 0.3, showAt: 3, maxEvidence: 5 };

export interface PhoneWatch {
  evidence: number;
  out: boolean;
}

export const newPhoneWatch = (): PhoneWatch => ({ evidence: 0, out: false });

/** Highest phone score from detector categories (COCO name "cell phone"), 0 if none. */
export function phoneScore(detections: readonly { categories: readonly { categoryName: string; score: number }[] }[]): number {
  let best = 0;
  for (const d of detections) for (const c of d.categories) if (c.categoryName === "cell phone" && c.score > best) best = c.score;
  return best;
}

/** Feed one detector check (the best phone score in that frame). */
export function phoneStep(w: PhoneWatch, score: number, cfg: PhoneConfig = PHONE_CONFIG): PhoneWatch {
  const hit = score >= (w.out ? cfg.keepScore : cfg.minScore);
  const evidence = Math.min(cfg.maxEvidence, Math.max(0, w.evidence + (hit ? 1 : -1)));
  return { evidence, out: w.out ? evidence > 0 : evidence >= cfg.showAt };
}

/** "Putting it away" clears the phone reminder; it comes back only if the phone stays in view. */
export const dismissPhone = (w: PhoneWatch): PhoneWatch => (w.out ? newPhoneWatch() : w);

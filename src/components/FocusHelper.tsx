"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  acknowledge, dismissPhone, headPose, newPhoneWatch, newTracker, phoneScore, phoneStep, step,
  type PhoneWatch, type Tracker,
} from "@/lib/focus";

/*
 * Focus helper: an opt-in, on-device camera nudge.
 * - The camera picture is analysed in this browser by MediaPipe (a face landmarker for where the
 *   learner is looking, and, only if the learner switches on the early-test phone check, an object
 *   detector that only looks for a phone), then dropped.
 *   Nothing is recorded, stored or uploaded.
 * - The MediaPipe runtime is served from this site (/mediapipe, copied from node_modules at build).
 *   The two model files are downloaded from Google's model storage.
 * - It is a gentle reminder, not a medical or attention-measuring tool.
 */

const MODEL_URL = "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task";
const OBJECT_MODEL_URL = "https://storage.googleapis.com/mediapipe-models/object_detector/efficientdet_lite2/int8/1/efficientdet_lite2.tflite";
const SESSION_KEY = "see-the-math:focus-on";
const SOUND_KEY = "see-the-math:focus-sound";
/** The phone check is an early test, so it is off unless the learner switches it on. */
const PHONE_KEY = "see-the-math:focus-phone";
const SAMPLE_MS = 250;
/** The phone check is heavier (about 150 ms on a laptop CPU), so it runs once a second. */
const OBJECT_EVERY = 4;

type Phase = "off" | "asking" | "starting" | "on" | "error";

interface Landmarker {
  detectForVideo(video: HTMLVideoElement, time: number): { faceLandmarks: { x: number; y: number }[][] };
  close(): void;
}
interface ObjectFinder {
  detectForVideo(video: HTMLVideoElement, time: number): { detections: { categories: { categoryName: string; score: number }[] }[] };
  close(): void;
}

/*
 * MediaPipe's wasm prints harmless start-up notes ("INFO: Created TensorFlow Lite XNNPACK delegate
 * for CPU.") through console.error, which the Next.js dev overlay shows as an error. Drop only those.
 */
let quieted = false;
function quietMediapipeInfo() {
  if (quieted || typeof console === "undefined") return;
  quieted = true;
  const original = console.error.bind(console);
  console.error = (...args: unknown[]) => {
    if (typeof args[0] === "string" && /^(INFO|I\d{4}|W\d{4}): /.test(args[0])) return;
    original(...args);
  };
}

async function withFallback<T>(make: (delegate: "GPU" | "CPU") => Promise<T>): Promise<T> {
  try {
    return await make("GPU");
  } catch {
    return await make("CPU");
  }
}

async function loadVision() {
  quietMediapipeInfo();
  const mp = await import("@mediapipe/tasks-vision");
  const fileset = await mp.FilesetResolver.forVisionTasks("/mediapipe");
  return { mp, fileset };
}

async function createFace(): Promise<Landmarker> {
  const { mp, fileset } = await loadVision();
  return withFallback((delegate) =>
    mp.FaceLandmarker.createFromOptions(fileset, { baseOptions: { modelAssetPath: MODEL_URL, delegate }, runningMode: "VIDEO", numFaces: 1 }),
  );
}

/*
 * The phone check (early test). Loaded only when the learner switches it on, so the 7.5 MB model is
 * not downloaded otherwise. If it cannot load, the look-away nudge still works.
 * It runs on the CPU on purpose: with the GPU delegate this int8 model scored real phones near 0
 * (tested: 0.00 on GPU against 0.50 on CPU for the same frames).
 */
async function createPhoneFinder(): Promise<ObjectFinder | null> {
  try {
    const { mp, fileset } = await loadVision();
    return await mp.ObjectDetector.createFromOptions(fileset, {
      baseOptions: { modelAssetPath: OBJECT_MODEL_URL, delegate: "CPU" },
      runningMode: "VIDEO",
      categoryAllowlist: ["cell phone"],
      scoreThreshold: 0.25,
      maxResults: 3,
    });
  } catch {
    return null;
  }
}

/** A soft two-note chime made in the browser (no sound file). Quiet on purpose. */
function chime(ctx: AudioContext | null) {
  if (!ctx) return;
  void ctx.resume().catch(() => undefined);
  const t0 = ctx.currentTime + 0.02;
  [659.25, 880].forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    const t = t0 + i * 0.18;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.08, t + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.65);
  });
}

function newAudio(): AudioContext | null {
  const Ctor = typeof window !== "undefined" ? window.AudioContext : undefined;
  try {
    return Ctor ? new Ctor() : null;
  } catch {
    return null;
  }
}

const remembered = () => {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
};
const soundRemembered = () => {
  try {
    return window.sessionStorage.getItem(SOUND_KEY) !== "off";
  } catch {
    return true;
  }
};
const rememberSound = (on: boolean) => {
  try {
    window.sessionStorage.setItem(SOUND_KEY, on ? "on" : "off");
  } catch {
    // Not remembered in private mode.
  }
};

const phoneRemembered = () => {
  try {
    return window.sessionStorage.getItem(PHONE_KEY) === "on";
  } catch {
    return false;
  }
};
const rememberPhone = (on: boolean) => {
  try {
    if (on) window.sessionStorage.setItem(PHONE_KEY, "on");
    else window.sessionStorage.removeItem(PHONE_KEY);
  } catch {
    // Not remembered in private mode.
  }
};

type Nudge = "drift" | "away" | "phone" | null;
const NUDGE_TEXT: Record<Exclude<Nudge, null>, { lead: string; body: string; button: string }> = {
  drift: { lead: "Still with me?", body: "Take a breath and look back at the lesson. Working on paper? That\u2019s fine, carry on.", button: "I\u2019m here" },
  away: { lead: "Still there?", body: "The lesson is waiting right where you left it. One small step and you\u2019re back in.", button: "I\u2019m here" },
  phone: { lead: "Phone out?", body: "Put it face down for now. This lesson only takes a few minutes.", button: "Putting it away" },
};

const remember = (on: boolean) => {
  try {
    if (on) window.sessionStorage.setItem(SESSION_KEY, "1");
    else window.sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // Private mode: the choice just isn't remembered between lessons.
  }
};

export function FocusHelper() {
  const [phase, setPhase] = useState<Phase>("off");
  const [error, setError] = useState("");
  const [tracker, setTracker] = useState<Tracker>(newTracker);
  const [phone, setPhone] = useState<PhoneWatch>(newPhoneWatch);
  const [sound, setSound] = useState(true);
  /** off: not wanted; loading: model downloading; on: running; failed: could not load. */
  const [phoneCheck, setPhoneCheck] = useState<"off" | "loading" | "on" | "failed">("off");
  const video = useRef<HTMLVideoElement>(null);
  const stream = useRef<MediaStream | null>(null);
  const landmarker = useRef<Landmarker | null>(null);
  const finder = useRef<ObjectFinder | null>(null);
  const audio = useRef<AudioContext | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const live = useRef<Tracker>(newTracker());
  const livePhone = useRef<PhoneWatch>(newPhoneWatch());

  const stop = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
    landmarker.current?.close();
    landmarker.current = null;
    finder.current?.close();
    finder.current = null;
    setPhoneCheck("off");
  }, []);

  const startPhone = useCallback(async () => {
    setPhoneCheck("loading");
    const od = await createPhoneFinder();
    // The learner may have switched it off, or turned the helper off, while it loaded.
    if (!phoneRemembered() || !stream.current) {
      od?.close();
      setPhoneCheck("off");
      return;
    }
    livePhone.current = newPhoneWatch();
    setPhone(livePhone.current);
    finder.current = od;
    setPhoneCheck(od ? "on" : "failed");
  }, []);

  const start = useCallback(async () => {
    setPhase("starting");
    setError("");
    setSound(soundRemembered());
    // Made during the button press so the browser allows the chime later.
    if (!audio.current) audio.current = newAudio();
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error("no-camera");
      stream.current = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } }, audio: false });
      const v = video.current;
      if (!v) throw new Error("no-video");
      v.srcObject = stream.current;
      await v.play();
      landmarker.current = await createFace();
      live.current = newTracker();
      livePhone.current = newPhoneWatch();
      setTracker(live.current);
      setPhone(livePhone.current);
      let tick = 0;
      timer.current = setInterval(() => {
        const lm = landmarker.current;
        if (!lm || !v || v.readyState < 2) return;
        const now = performance.now();
        const result = lm.detectForVideo(v, now);
        const next = step(live.current, now, headPose(result.faceLandmarks[0]));
        const changed = next.state !== live.current.state || next.returns !== live.current.returns;
        live.current = next;
        if (changed) setTracker(next);
        tick += 1;
        const od = finder.current;
        if (od && tick % OBJECT_EVERY === 0) {
          const p = phoneStep(livePhone.current, phoneScore(od.detectForVideo(v, now + 0.5).detections));
          const phoneChanged = p.out !== livePhone.current.out;
          livePhone.current = p;
          if (phoneChanged) setPhone(p);
        }
      }, SAMPLE_MS);
      remember(true);
      setPhase("on");
      if (phoneRemembered()) void startPhone();
    } catch (e) {
      stop();
      remember(false);
      const name = e instanceof Error ? e.name : "";
      const message = e instanceof Error ? e.message : "";
      setError(
        name === "NotAllowedError"
          ? "The camera was blocked. You can allow it in your browser's site settings, or just carry on without it."
          : message === "no-camera" || name === "NotFoundError"
            ? "No camera was found on this device. Everything else works without it."
            : "The focus helper could not start on this device. Everything else works without it.",
      );
      setPhase("error");
    }
  }, [stop, startPhone]);

  // Turn back on in the next lesson if the learner switched it on earlier in this visit.
  useEffect(() => {
    if (!remembered()) return;
    const t = setTimeout(() => void start(), 0);
    return () => clearTimeout(t);
  }, [start]);
  useEffect(() => stop, [stop]);

  const turnOff = () => {
    stop();
    remember(false);
    setPhase("off");
  };
  const imHere = () => {
    live.current = acknowledge(live.current);
    livePhone.current = dismissPhone(livePhone.current);
    setTracker(live.current);
    setPhone(livePhone.current);
  };
  const togglePhone = () => {
    if (phoneCheck === "on" || phoneCheck === "loading") {
      rememberPhone(false);
      finder.current?.close();
      finder.current = null;
      livePhone.current = newPhoneWatch();
      setPhone(livePhone.current);
      setPhoneCheck("off");
    } else {
      rememberPhone(true);
      void startPhone();
    }
  };
  const toggleSound = () => {
    const on = !sound;
    setSound(on);
    rememberSound(on);
    if (on) chime(audio.current);
  };

  const nudge: Nudge =
    phase !== "on" ? null : phoneCheck === "on" && phone.out ? "phone" : tracker.state === "away" ? "away" : tracker.state === "drifting" ? "drift" : null;

  // One soft chime each time a new reminder appears (not repeated while it stays up).
  useEffect(() => {
    if (nudge && sound) chime(audio.current);
  }, [nudge, sound]);

  return (
    <div className="focus-helper">
      {/* The camera feed is used only for analysis and is never shown or saved. */}
      <video ref={video} muted playsInline aria-hidden="true" className="focus-video" />

      {(phase === "off" || phase === "error") && (
        <button type="button" className="read-aloud" onClick={() => setPhase("asking")}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="12" cy="12" r="3" fill="currentColor" />
          </svg>
          Focus helper
        </button>
      )}

      {phase === "asking" && (
        <div className="focus-panel" role="dialog" aria-labelledby="focus-title">
          <p id="focus-title" className="focus-title">Focus helper</p>
          <p>It uses your camera to notice when you have looked away for about 10 seconds, and gives you a gentle nudge with a soft chime.</p>
          <ul>
            <li>The video stays on this device. Nothing is recorded or sent anywhere.</li>
            <li>Short glances and looking down at paper are fine.</li>
            <li>You can mute the chime.</li>
            <li>There is also a phone check you can switch on. It is an early test and can miss phones.</li>
            <li>Turn it off any time. It is a reminder, not a test.</li>
          </ul>
          <div className="choice-row">
            <button type="button" className="primary" onClick={() => void start()}>Turn on the camera</button>
            <button type="button" className="secondary" onClick={() => setPhase("off")}>Not now</button>
          </div>
        </div>
      )}

      {phase === "starting" && <p className="focus-status" aria-live="polite">Starting the focus helper…</p>}

      {phase === "error" && <p className="focus-status wrongish" role="status">{error}</p>}

      {phase === "on" && (
        <div className="focus-status" aria-live="polite">
          <span className={`focus-dot ${tracker.state}`} aria-hidden="true" />
          <span>
            {tracker.state === "calibrating" ? "Look at the screen for a moment…" : "Focus helper is on"}
            {tracker.returns > 0 && ` · back ${tracker.returns} ${tracker.returns === 1 ? "time" : "times"}`}
          </span>
          <button type="button" className="link-button" aria-pressed={sound} onClick={toggleSound}>
            {sound ? "Sound on" : "Sound off"}
          </button>
          <button type="button" className="link-button" aria-pressed={phoneCheck === "on" || phoneCheck === "loading"} onClick={togglePhone}>
            {phoneCheck === "loading" ? "Phone check: loading…" : phoneCheck === "on" ? "Phone check (early test): on" : "Phone check (early test): off"}
          </button>
          <button type="button" className="link-button" onClick={turnOff}>Turn off</button>
        </div>
      )}
      {phase === "on" && phoneCheck === "failed" && (
        <p className="focus-status wrongish" role="status">The phone check could not load on this device. The rest of the focus helper still works.</p>
      )}

      {nudge && (
        <div className="focus-nudge" role="alert">
          <p><strong>{NUDGE_TEXT[nudge].lead}</strong> {NUDGE_TEXT[nudge].body}</p>
          <button type="button" className="primary" onClick={imHere}>{NUDGE_TEXT[nudge].button}</button>
        </div>
      )}
    </div>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { acknowledge, headPose, newTracker, step, type Tracker } from "@/lib/focus";

/*
 * Focus helper: an opt-in, on-device camera nudge.
 * - The camera picture is analysed in this browser by MediaPipe's face landmarker and then dropped.
 *   Nothing is recorded, stored or uploaded.
 * - The MediaPipe runtime is served from this site (/mediapipe, copied from node_modules at build).
 *   The face model file is downloaded once from Google's model storage.
 * - It is a gentle reminder, not a medical or attention-measuring tool.
 */

const MODEL_URL = "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task";
const SESSION_KEY = "see-the-math:focus-on";
const SAMPLE_MS = 250;

type Phase = "off" | "asking" | "starting" | "on" | "error";

interface Landmarker {
  detectForVideo(video: HTMLVideoElement, time: number): { faceLandmarks: { x: number; y: number }[][] };
  close(): void;
}

async function createLandmarker(): Promise<Landmarker> {
  const { FaceLandmarker, FilesetResolver } = await import("@mediapipe/tasks-vision");
  const fileset = await FilesetResolver.forVisionTasks("/mediapipe");
  const options = (delegate: "GPU" | "CPU") => ({
    baseOptions: { modelAssetPath: MODEL_URL, delegate },
    runningMode: "VIDEO" as const,
    numFaces: 1,
  });
  try {
    return await FaceLandmarker.createFromOptions(fileset, options("GPU"));
  } catch {
    return await FaceLandmarker.createFromOptions(fileset, options("CPU"));
  }
}

const remembered = () => {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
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
  const video = useRef<HTMLVideoElement>(null);
  const stream = useRef<MediaStream | null>(null);
  const landmarker = useRef<Landmarker | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const live = useRef<Tracker>(newTracker());

  const stop = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
    landmarker.current?.close();
    landmarker.current = null;
  }, []);

  const start = useCallback(async () => {
    setPhase("starting");
    setError("");
    try {
      if (!navigator.mediaDevices?.getUserMedia) throw new Error("no-camera");
      stream.current = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user", width: 320, height: 240 }, audio: false });
      const v = video.current;
      if (!v) throw new Error("no-video");
      v.srcObject = stream.current;
      await v.play();
      landmarker.current = await createLandmarker();
      live.current = newTracker();
      setTracker(live.current);
      timer.current = setInterval(() => {
        const lm = landmarker.current;
        if (!lm || !v || v.readyState < 2) return;
        const now = performance.now();
        const result = lm.detectForVideo(v, now);
        const next = step(live.current, now, headPose(result.faceLandmarks[0]));
        const changed = next.state !== live.current.state || next.returns !== live.current.returns;
        live.current = next;
        if (changed) setTracker(next);
      }, SAMPLE_MS);
      remember(true);
      setPhase("on");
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
  }, [stop]);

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
    setTracker(live.current);
  };

  const nudge = phase === "on" && (tracker.state === "drifting" || tracker.state === "away");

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
          <p>It uses your camera to notice when you have looked away for a while, and gives you a gentle nudge.</p>
          <ul>
            <li>The video stays on this device. Nothing is recorded or sent anywhere.</li>
            <li>Short glances and looking down at paper are fine.</li>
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
          <button type="button" className="link-button" onClick={turnOff}>Turn off</button>
        </div>
      )}

      {nudge && (
        <div className="focus-nudge" role="alert">
          <p><strong>Still with me?</strong> Take a breath and look back at the lesson. Working on paper? That&rsquo;s fine, carry on.</p>
          <button type="button" className="primary" onClick={imHere}>I&rsquo;m here</button>
        </div>
      )}
    </div>
  );
}

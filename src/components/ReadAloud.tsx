"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { toSpeech } from "@/lib/speech";

const noop = () => () => {};
const canSpeak = () => typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

/**
 * "Read it to me": speaks the given text with the browser's own voice (Web Speech API).
 * Nothing is sent to a server. Hidden in browsers without speech support.
 */
export function ReadAloud({ getText, label = "Read it to me" }: { getText: () => string; label?: string }) {
  const supported = useSyncExternalStore(noop, canSpeak, () => false);
  const [speaking, setSpeaking] = useState(false);

  // Stop talking when this part of the page goes away (e.g. the learner moves to the next step).
  useEffect(() => () => { if (canSpeak()) window.speechSynthesis.cancel(); }, []);

  if (!supported) return null;

  function toggle() {
    const synth = window.speechSynthesis;
    synth.cancel();
    if (speaking) {
      setSpeaking(false);
      return;
    }
    const u = new SpeechSynthesisUtterance(toSpeech(getText()));
    u.lang = document.documentElement.lang || "en";
    u.rate = 0.92;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    setSpeaking(true);
    synth.speak(u);
  }

  return (
    <button type="button" className="read-aloud" onClick={toggle} aria-pressed={speaking}>
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
        {speaking ? <path d="M16 9l5 6M21 9l-5 6" stroke="currentColor" strokeWidth="2" /> : <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" strokeWidth="2" fill="none" />}
      </svg>
      {speaking ? "Stop reading" : label}
    </button>
  );
}

/** Reads the headings and paragraphs inside an element, in order. */
export const textOf = (el: HTMLElement | null) =>
  el ? Array.from(el.querySelectorAll("h1, h2, legend, p")).map((n) => n.textContent?.trim()).filter(Boolean).join(". ") : "";

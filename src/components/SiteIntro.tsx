"use client";

import { useEffect, useState } from "react";

export const INTRO_KEY = "see-the-math:intro";
const WORD = "See the Math";

/**
 * The opening moment of the site: a curve draws itself on squared paper, a gold dot rides it,
 * and the name writes itself in. Plays once per tab, about 3 seconds, and can be skipped.
 * Hidden entirely for people who prefer reduced motion (see globals.css).
 */
export function SiteIntro() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* storage blocked: nothing to remember */
    }
  }, []);

  if (gone) return null;

  return (
    <div className="site-intro">
      <div className="site-intro-art" aria-hidden="true">
        <svg viewBox="0 0 320 200" className="site-intro-pic">
          <path d="M30 170 H300 M60 190 V20" className="si-axes" pathLength={1} />
          <path id="si-curve" d="M40 60 C110 210 190 210 290 40" className="si-curve" pathLength={1} />
          <circle r={9} className="si-dot">
            <animateMotion dur="1.2s" begin="1.1s" fill="freeze" path="M40 60 C110 210 190 210 290 40" />
          </circle>
        </svg>
        <p className="si-word">
          {WORD.split("").map((ch, i) => (
            <span key={i} style={{ animationDelay: `${1.2 + i * 0.06}s` }}>{ch === " " ? "\u00a0" : ch}</span>
          ))}
        </p>
        <p className="si-tag">Maths you can see and touch.</p>
      </div>
      <button type="button" className="si-skip" onClick={() => setGone(true)}>Skip intro</button>
    </div>
  );
}

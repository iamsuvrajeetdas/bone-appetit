"use client";

import { useEffect, useState } from "react";

// Runs before paint (rendered by the landing page only): turns the shutter on for the first visit of this tab session,
// unless the device asks for reduced motion. Without it the shutter stays hidden (CSS), so there is no flash.
export const INTRO_GATE = `try{if(!sessionStorage.getItem("ba_intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){sessionStorage.setItem("ba_intro","1");document.documentElement.classList.add("intro-on")}}catch(e){}`;

// ~1.6s: a grey plastic toy crumbles, a golden chew pops in on a kraft ingredient label, then the label peels away
// from the bottom-right corner onto the hero. Any click, scroll, touch or key skips it.
export default function Intro() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("intro-on")) return setDone(true);
    const end = () => {
      html.classList.remove("intro-on");
      setDone(true);
    };
    const t = setTimeout(end, 1650);
    const events = ["wheel", "touchstart", "keydown", "pointerdown"];
    events.forEach((e) => addEventListener(e, end, { once: true, passive: true }));
    return () => {
      clearTimeout(t);
      events.forEach((e) => removeEventListener(e, end));
    };
  }, []);

  if (done) return null;
  return (
    <div id="shutter" aria-hidden="true">
      <div className="shutter-label">
        <p className="shutter-text">Ingredients: bone broth, pork gelatin, sea salt.</p>
        <svg className="shutter-stage" viewBox="0 0 200 90">
          <g className="shutter-toy" fill="#9aa3ad">
            <circle className="frag f1" cx="30" cy="30" r="16" />
            <circle className="frag f2" cx="30" cy="60" r="16" />
            <rect className="frag f3" x="34" y="34" width="66" height="22" rx="4" />
            <rect className="frag f4" x="100" y="34" width="66" height="22" rx="4" />
            <circle className="frag f5" cx="170" cy="30" r="16" />
            <circle className="frag f6" cx="170" cy="60" r="16" />
          </g>
          <g className="shutter-chew">
            <rect x="22" y="28" width="156" height="34" rx="17" fill="#c8862f" />
            <rect x="30" y="34" width="140" height="8" rx="4" fill="#e3b064" opacity="0.7" />
          </g>
        </svg>
        <p className="shutter-skip">Tap or scroll to skip</p>
      </div>
    </div>
  );
}

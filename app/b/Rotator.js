"use client";

import { useEffect, useState } from "react";

// The page's one moving moment: the headline cycles through what dogs chew today.
// Reduced motion keeps the first word still. Screen readers get the full sentence once (sr-only text in the page).
export default function Rotator({ words }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 1900);
    return () => clearInterval(t);
  }, [words.length]);
  return (
    <span className="lb-rot" aria-hidden="true">
      <span key={i} className="lb-rot-word">{words[i]}</span>
    </span>
  );
}

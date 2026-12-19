"use client";

import { useEffect, useState } from "react";

// Mobile-only bar (CSS hides it on desktop): shows once the hero scrolls away, hides while pricing is on screen.
export default function StickyCta({ from }) {
  const [heroGone, setHeroGone] = useState(false);
  const [pricingVisible, setPricingVisible] = useState(false);

  useEffect(() => {
    const watch = (id, set) => {
      const el = document.getElementById(id);
      if (!el) return () => {};
      const io = new IntersectionObserver(([e]) => set(e.isIntersecting));
      io.observe(el);
      return () => io.disconnect();
    };
    const a = watch("top", (v) => setHeroGone(!v));
    const b = watch("pricing", setPricingVisible);
    return () => (a(), b());
  }, []);

  if (!heroGone || pricingVisible) return null;
  return (
    <div className="sticky-cta">
      <span>
        From <strong>{from}</strong> a chew
      </span>
      <a className="btn" href="#pricing">Shop packs</a>
    </div>
  );
}

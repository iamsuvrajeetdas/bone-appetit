"use client";

import { useEffect } from "react";

// Page-wide motion: fade-up on scroll ([data-reveal]), slow parallax ([data-parallax]), pointer tilt ([data-tilt]).
// Does nothing when the device asks for reduced motion; without JS everything is simply visible.
export default function Motion() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.classList.add("motion");

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
      { threshold: 0.12 }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    const layers = [...document.querySelectorAll("[data-parallax]")];
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        for (const el of layers) {
          const r = el.parentElement.getBoundingClientRect();
          if (r.bottom < 0 || r.top > innerHeight) continue;
          el.style.transform = `translate3d(0, ${((r.top + r.height / 2 - innerHeight / 2) * -0.08).toFixed(1)}px, 0) scale(1.12)`;
        }
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Delegated so it keeps working when React re-renders the cards.
    let tilted = null;
    const reset = () => tilted && ((tilted.style.transform = ""), (tilted = null));
    const onMove = (e) => {
      const el = e.target.closest?.("[data-tilt]");
      if (el !== tilted) reset();
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(800px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg)`;
      tilted = el;
    };
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (fine) document.addEventListener("pointermove", onMove);

    return () => {
      root.classList.remove("motion");
      io.disconnect();
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      if (fine) document.removeEventListener("pointermove", onMove);
      reset();
    };
  }, []);
  return null;
}

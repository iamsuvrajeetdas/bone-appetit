"use client";

import { useEffect, useRef } from "react";

// Muted looping clip that loads nothing until it is near the screen, then plays. The poster photo shows until then.
// When the phone won't autoplay (Low Power Mode, Reduce Motion), it shows the play button so a tap starts it.
// React leaves `muted` out of server HTML, so we mute in code.
export default function AutoVideo(props) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    const showPlay = () => (v.controls = true);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return showPlay();
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(showPlay) : v.pause()),
      { rootMargin: "200px" },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} muted loop playsInline preload="none" {...props} />;
}

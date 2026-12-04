"use client";

import { useEffect, useRef } from "react";

// Full-bleed farm footage behind the hero. The video only loads on wide
// screens with motion allowed and no data-saver; everyone else sees the
// optimised hero photo underneath. No poster: that photo already shows
// through until the first frame plays, so phones never download it twice.
export function HeroVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const wide = window.matchMedia("(min-width: 1024px)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!wide || calm || saver) return;
    v.src = src;
    v.play().catch(() => {});
  }, [src]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
      className="absolute inset-0 size-full object-cover"
    />
  );
}

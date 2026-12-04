"use client";

import { useRef, useState } from "react";

export type Clip = { src: string; poster: string; title: string; tall?: boolean };

// One big screen, a reel of clips beside it. Nothing downloads until played.
export function VideoStage({ clips, playLabel }: { clips: Clip[]; playLabel: string }) {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLVideoElement>(null);
  const clip = clips[active];

  function pick(i: number) {
    setActive(i);
    requestAnimationFrame(() => ref.current?.play().catch(() => {}));
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
      <div className="relative overflow-hidden rounded-2xl bg-black">
        <video
          key={clip.src}
          ref={ref}
          controls
          playsInline
          preload="none"
          poster={clip.poster}
          src={clip.src}
          aria-label={`${playLabel}: ${clip.title}`}
          className={`mx-auto w-full ${clip.tall ? "aspect-video object-contain" : "aspect-video object-cover"}`}
        />
      </div>
      <ol className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1 lg:content-start">
        {clips.map((c, i) => (
          <li key={c.src}>
            <button
              type="button"
              onClick={() => pick(i)}
              aria-pressed={i === active}
              className={`group flex w-full items-center gap-4 rounded-xl border px-4 py-3 text-start transition-colors ${
                i === active
                  ? "border-orange bg-orange text-ink"
                  : "border-white/15 text-white hover:border-white/40 hover:bg-white/5"
              }`}
            >
              <span
                className={`grid size-10 shrink-0 place-items-center rounded-full ${
                  i === active ? "bg-ink text-orange" : "bg-white/10 text-white group-hover:bg-white/20"
                }`}
              >
                <svg viewBox="0 0 24 24" className="size-4 rtl:-scale-x-100" fill="currentColor" aria-hidden>
                  <path d="M8 5.5v13l10.5-6.5z" />
                </svg>
              </span>
              <span className="font-bold leading-snug">{c.title}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

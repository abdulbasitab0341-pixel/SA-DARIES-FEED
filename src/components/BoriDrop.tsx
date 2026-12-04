"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { preload } from "react-dom";
import type { Product } from "@/lib/site";
import { ProductArt } from "./ProductArt";

// The product falls into place when the page opens: gravity fall, a sack-like
// thud, a ground shadow that grows in and a puff of dust. Motion lives in
// globals.css (.bori-*). The animation waits (paused, off-screen) until the
// photo has loaded, so slow connections still see the drop instead of the
// bag popping in. A 2.5 s fallback releases it whatever happens.
// Put data-drop on an ancestor to hold its .after-drop / .badge-pop parts too.

const DUST = [
  [-70, -26, 14],
  [-110, -12, 9],
  [-40, -40, 7],
  [70, -24, 13],
  [115, -10, 9],
  [42, -38, 7],
  [-150, -4, 18],
  [150, -4, 18],
];

export function BoriDrop({
  product,
  alt,
  className = "",
  priority = false,
}: {
  product: Product;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  if (priority && product.photo) preload(product.photo, { as: "image", fetchPriority: "high" });
  const box = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const root = box.current;
    if (!root) return;
    const scope = (root.parentElement?.closest("[data-drop]") as HTMLElement | null) ?? root;
    const release = () => {
      root.setAttribute("data-ready", "");
      scope.setAttribute("data-ready", "");
    };
    const el = img.current;
    if (!el || el.complete) return release();
    el.addEventListener("load", release, { once: true });
    el.addEventListener("error", release, { once: true });
    const t = window.setTimeout(release, 2500);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div ref={box} data-drop className={`relative aspect-[900/1024] ${className}`}>
      <div aria-hidden className="bori-shadow absolute inset-x-[9%] top-[89%] h-[9%] rounded-[50%]" />
      {product.photo ? (
        // Served as-is: the file is already a small, trimmed WebP, so skipping
        // the image optimiser saves a slow first-time round trip.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={img}
          src={product.photo}
          alt={alt}
          width={900}
          height={1024}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          className="bori-drop relative h-full w-full object-contain"
        />
      ) : (
        <ProductArt product={product} className="bori-drop relative h-full w-full" />
      )}
      <div aria-hidden className="bori-dust absolute left-1/2 top-[92%]">
        {DUST.map(([x, y, s]) => (
          <i key={`${x}${y}`} style={{ "--x": `${x}px`, "--y": `${y}px`, "--s": `${s}px` } as CSSProperties} />
        ))}
      </div>
    </div>
  );
}

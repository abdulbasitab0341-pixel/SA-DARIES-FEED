import type { CSSProperties } from "react";
import Image from "next/image";
import type { Product } from "@/lib/site";
import { ProductArt } from "./ProductArt";

// The product falls into place when the page opens: gravity fall, a sack-like
// thud, a ground shadow that grows in and a puff of dust. Motion lives in
// globals.css (.bori-*); reduced-motion users see it already landed.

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
  sizes = "(min-width: 1024px) 460px, 80vw",
}: {
  product: Product;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div className={`relative aspect-[900/1024] ${className}`}>
      <div aria-hidden className="bori-shadow absolute inset-x-[9%] top-[89%] h-[9%] rounded-[50%]" />
      {product.photo ? (
        <Image
          src={product.photo}
          alt={alt}
          width={900}
          height={1024}
          priority={priority}
          sizes={sizes}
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

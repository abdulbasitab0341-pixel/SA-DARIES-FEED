// SA Dairies wordmark rebuilt in code from the owner's logo:
// heavy "SA", "Dairies", the orange double wave, and "Dairies & Feeds".

export function Wave({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 40" className={className} aria-hidden>
      <defs>
        <linearGradient id="sa-wave" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#e8620f" />
          <stop offset="1" stopColor="#ffa52e" />
        </linearGradient>
      </defs>
      <path
        d="M2 8c10 12 24 18 44 12C66 14 84 2 118 6c-20 4-34 14-52 24C46 40 22 38 6 24 3 20 2 14 2 8z"
        fill="url(#sa-wave)"
      />
      <path d="M62 36c12-8 26-14 50-14-16 3-28 9-38 17-4 1-9 0-12-3z" fill="url(#sa-wave)" />
    </svg>
  );
}

export function Logo({
  tone = "dark",
  className = "",
  compact = false,
}: {
  tone?: "dark" | "light";
  className?: string;
  compact?: boolean;
}) {
  const ink = tone === "dark" ? "text-ink" : "text-white";
  return (
    <span
      dir="ltr"
      className={`latin inline-grid grid-cols-[auto_auto] items-end gap-x-1.5 leading-none ${ink} ${className}`}
      aria-label="SA Dairies — Dairies & Feeds"
      role="img"
    >
      <span className="text-[1.9em] font-black tracking-[-0.06em]">SA</span>
      <span className="pb-[0.12em] text-[1.25em] font-extrabold tracking-[-0.02em]">Dairies</span>
      <Wave className="-mt-[0.15em] h-[0.75em] w-[2.3em]" />
      {!compact && (
        <span className="-mt-[0.1em] self-start text-[0.62em] font-bold tracking-[0.01em]">
          Dairies &amp; Feeds
        </span>
      )}
    </span>
  );
}

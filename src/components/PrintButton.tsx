"use client";

import { PrintIcon } from "./Icons";

export function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="flex h-12 items-center gap-2 rounded-xl border-[1.5px] border-ink px-5 font-bold text-ink hover:bg-sand"
    >
      <PrintIcon className="size-5" />
      {label}
    </button>
  );
}

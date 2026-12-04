"use client";

import { useId } from "react";

export function num(value: string) {
  const n = parseFloat(value.replace(/,/g, ""));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export const inputClass =
  "latin h-12 w-full min-w-0 rounded-xl border border-[#cfc8bc] bg-white px-3 text-lg font-semibold text-ink placeholder:font-normal placeholder:text-[#8a857d] focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange";

export function NumberField({
  label,
  value,
  onChange,
  placeholder,
  suffix,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  suffix?: string;
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-ink-soft ur-tight">
        {label}
      </label>
      <div className="relative mt-1.5">
        <input
          id={id}
          inputMode="decimal"
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value.replace(/[^0-9.]/g, ""))}
          className={`${inputClass} ${suffix ? "pe-14" : ""}`}
        />
        {suffix && (
          <span className="pointer-events-none absolute inset-y-0 end-3 flex items-center text-sm text-muted">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-ink-soft ur-tight">{label}</legend>
      <div className="mt-1.5 flex rounded-xl bg-sand p-1">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={value === o.value}
            onClick={() => onChange(o.value)}
            className={`h-10 flex-1 rounded-lg px-3 text-sm font-bold transition-colors ${
              value === o.value
                ? "bg-white text-ink shadow-[0_1px_3px_rgba(19,19,19,0.12)]"
                : "text-muted hover:text-ink"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function ResultRow({
  label,
  value,
  strong = false,
  tone,
}: {
  label: string;
  value: string;
  strong?: boolean;
  tone?: "good" | "bad";
}) {
  const color = tone === "good" ? "text-green" : tone === "bad" ? "text-[#c0261b]" : "text-ink";
  return (
    <div className={`flex items-baseline justify-between gap-4 py-2.5 ${strong ? "border-t-2 border-ink pt-3" : ""}`}>
      <dt className={`text-sm ur-tight ${strong ? "font-bold text-ink" : "text-muted"}`}>{label}</dt>
      <dd className={`latin text-end font-extrabold tracking-tight ${strong ? "text-3xl" : "text-xl"} ${color}`}>
        {value}
      </dd>
    </div>
  );
}

export function ToolFrame({
  id,
  title,
  lead,
  children,
  result,
}: {
  id: string;
  title: string;
  lead: string;
  children: React.ReactNode;
  result: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-line py-14 lg:py-16">
      <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-ink sm:text-3xl [html[lang=ur]_&]:font-bold">
            {title}
          </h2>
          <p className="mt-2 max-w-[48ch] text-muted">{lead}</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">{children}</div>
        </div>
        <div className="self-start rounded-2xl bg-sand p-5 sm:p-6">{result}</div>
      </div>
    </section>
  );
}

export function EmptyResult({ text }: { text: string }) {
  return <p className="py-6 text-center text-muted ur-tight">{text}</p>;
}

"use client";

import { useId, useMemo, useState } from "react";
import {
  BUSINESS,
  DICT,
  formatRs,
  whatsappLink,
  type Lang,
} from "@/lib/site";
import { MinusIcon, PlusIcon, WhatsAppIcon } from "./Icons";
import { useCatalog } from "./CatalogProvider";

const MAX_QTY = 999;

export function OrderSlip({ lang }: { lang: Lang }) {
  const t = DICT[lang].slip;
  const { products } = useCatalog();
  const uid = useId();
  const [qty, setQty] = useState<Record<string, number>>({});
  const [name, setName] = useState("");
  const [area, setArea] = useState("");

  const lines = products.filter((p) => (qty[p.id] ?? 0) > 0);
  const total = useMemo(
    () => lines.reduce((sum, p) => sum + p.price * (qty[p.id] ?? 0), 0),
    [lines, qty],
  );

  function setOne(id: string, value: number) {
    const v = Math.max(0, Math.min(MAX_QTY, Math.floor(value || 0)));
    setQty((q) => ({ ...q, [id]: v }));
  }

  const message = [
    t.msgHello,
    ...lines.map(
      (p) =>
        `• ${p.name[lang]} × ${qty[p.id]} ${p.unit[lang]} (${formatRs(p.price)})`,
    ),
    `${t.msgTotal}: ${formatRs(total)}`,
    name.trim() ? `${t.msgName}: ${name.trim()}` : "",
    area.trim() ? `${t.msgArea}: ${area.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const ready = lines.length > 0;

  return (
    <div className="slip-in relative mx-auto w-full max-w-md text-ink">
      <div className="slip-edge" aria-hidden />
      <div className="rounded-b-2xl border-x border-b border-line bg-white px-5 pb-5 pt-3 shadow-[0_24px_48px_-12px_rgba(19,19,19,0.28)]">
        <div className="flex items-baseline justify-between border-b border-dashed border-line pb-3">
          <h2 className="text-lg font-extrabold text-ink ur-tight">{t.title}</h2>
          <span className="latin text-xs font-semibold text-muted">
            {BUSINESS.name}
          </span>
        </div>

        <ul className="divide-y divide-sand">
          {products.map((p) => {
            const q = qty[p.id] ?? 0;
            const inputId = `${uid}-${p.id}`;
            return (
              <li key={p.id} className="flex items-center gap-3 py-3">
                <div className="min-w-0 flex-1">
                  <label htmlFor={inputId} className="block font-bold leading-snug ur-tight">
                    {p.name[lang]}
                  </label>
                  <span className="latin text-sm text-muted">
                    {formatRs(p.price)}{" "}
                    <span className="font-[family-name:var(--font-urdu)]">
                      / {p.unit[lang]}
                    </span>
                  </span>
                </div>
                <div className="flex shrink-0 items-center rounded-xl bg-sand p-1">
                  <button
                    type="button"
                    onClick={() => setOne(p.id, q - 1)}
                    disabled={q === 0}
                    aria-label={`${t.less}: ${p.name[lang]}`}
                    className="grid size-11 place-items-center rounded-lg text-ink transition-colors hover:bg-white disabled:cursor-not-allowed disabled:text-[#b3aa9a] disabled:hover:bg-transparent"
                  >
                    <MinusIcon className="size-5" />
                  </button>
                  <input
                    id={inputId}
                    inputMode="numeric"
                    pattern="[0-9]*"
                    value={q}
                    onChange={(e) => setOne(p.id, Number(e.target.value.replace(/\D/g, "")))}
                    onFocus={(e) => e.target.select()}
                    aria-label={`${t.qty}: ${p.name[lang]}`}
                    className="latin w-11 bg-transparent text-center text-lg font-extrabold text-ink outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setOne(p.id, q + 1)}
                    aria-label={`${t.more}: ${p.name[lang]}`}
                    className="grid size-11 place-items-center rounded-lg bg-ink text-white transition-colors hover:bg-orange-press"
                  >
                    <PlusIcon className="size-5" />
                  </button>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-1 flex items-center justify-between rounded-xl bg-sand px-4 py-3">
          <span className="text-sm font-semibold text-muted ur-tight">{t.total}</span>
          <span
            className="latin text-2xl font-extrabold tracking-tight text-ink"
            aria-live="polite"
          >
            {formatRs(total)}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.name}
            aria-label={t.name}
            autoComplete="name"
            className="h-12 min-w-0 rounded-xl border border-[#cbd5e1] bg-white px-3 text-base text-ink placeholder:text-muted focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange"
          />
          <input
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder={t.area}
            aria-label={t.area}
            autoComplete="address-level2"
            className="h-12 min-w-0 rounded-xl border border-[#cbd5e1] bg-white px-3 text-base text-ink placeholder:text-muted focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange"
          />
        </div>

        {ready ? (
          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex h-14 items-center justify-center gap-2 rounded-xl bg-green text-lg font-bold text-white transition-colors hover:bg-green-deep"
          >
            <WhatsAppIcon className="size-6" />
            <span className="ur-tight">{t.send}</span>
          </a>
        ) : (
          <p className="mt-3 flex h-14 items-center justify-center rounded-xl border border-dashed border-line text-center text-sm font-semibold text-muted ur-tight">
            {t.empty}
          </p>
        )}

        <p className="mt-3 text-xs leading-relaxed text-muted ur-tight">{t.note}</p>
      </div>
    </div>
  );
}

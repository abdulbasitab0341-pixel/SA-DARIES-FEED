"use client";

import { useState } from "react";
import { PRODUCTS, formatRs, type Lang } from "@/lib/site";
import { TOOLS_TEXT } from "@/lib/tools-text";
import { EmptyResult, NumberField, ToolFrame, num } from "./ui";

const FEED = PRODUCTS.find((p) => p.id === "dairy-feed")!;
const BAG_KG = 40;

export function MilkCalculator({ lang }: { lang: Lang }) {
  const t = TOOLS_TEXT[lang];
  const [animals, setAnimals] = useState("");
  const [litres, setLitres] = useState("");
  const [rate, setRate] = useState("");
  const [feedKg, setFeedKg] = useState("");

  const a = num(animals);
  const incomeDay = a * num(litres) * num(rate);
  const feedDay = (a * num(feedKg) * FEED.price) / BAG_KG;
  const ready = incomeDay > 0;
  const round = (n: number) => formatRs(Math.round(n));
  const balanceDay = incomeDay - feedDay;

  return (
    <ToolFrame
      id="milk"
      title={t.milk.title}
      lead={t.milk.lead}
      result={
        ready ? (
          <>
            <div className="grid grid-cols-[1fr_auto_auto] gap-x-5 text-sm text-muted">
              <span />
              <span className="text-end ur-tight">{t.common.perDay}</span>
              <span className="text-end ur-tight">{t.common.perMonth}</span>
            </div>
            <dl>
              {[
                { label: t.milk.income, d: incomeDay },
                { label: t.milk.feedCost, d: feedDay },
              ].map((r) => (
                <div key={r.label} className="grid grid-cols-[1fr_auto_auto] items-baseline gap-x-5 py-2.5">
                  <dt className="text-sm text-muted ur-tight">{r.label}</dt>
                  <dd className="latin text-end text-lg font-bold text-ink">{round(r.d)}</dd>
                  <dd className="latin text-end text-lg font-extrabold text-ink">{round(r.d * 30)}</dd>
                </div>
              ))}
              <div className="grid grid-cols-[1fr_auto_auto] items-baseline gap-x-5 border-t-2 border-ink pt-3">
                <dt className="text-sm font-bold text-ink ur-tight">{t.milk.balance}</dt>
                <dd className={`latin text-end text-lg font-bold ${balanceDay >= 0 ? "text-green" : "text-[#c0261b]"}`}>
                  {round(balanceDay)}
                </dd>
                <dd className={`latin text-end text-2xl font-black ${balanceDay >= 0 ? "text-green" : "text-[#c0261b]"}`}>
                  {round(balanceDay * 30)}
                </dd>
              </div>
            </dl>
            <p className="mt-4 text-xs text-muted ur-tight">{t.milk.note}</p>
          </>
        ) : (
          <EmptyResult text={t.common.fill} />
        )
      }
    >
      <NumberField label={t.common.animals} value={animals} onChange={setAnimals} placeholder="10" />
      <NumberField label={t.milk.litres} value={litres} onChange={setLitres} suffix="L" />
      <NumberField label={t.milk.rate} value={rate} onChange={setRate} suffix="Rs" />
      <NumberField label={t.milk.feedKg} value={feedKg} onChange={setFeedKg} suffix="kg" />
    </ToolFrame>
  );
}

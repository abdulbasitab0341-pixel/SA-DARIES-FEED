"use client";

import { useEffect, useState } from "react";
import { BUSINESS, PRODUCTS, formatRs, whatsappLink, type Lang } from "@/lib/site";
import { TOOLS_TEXT } from "@/lib/tools-text";
import { MinusIcon, PlusIcon, PrintIcon, WhatsAppIcon } from "../Icons";
import { Logo } from "../Logo";
import { Segmented, inputClass, num } from "./ui";

type Line = { key: number; item: string; name: string; qty: string; rate: string };

let nextKey = 1;
function newLine(item = PRODUCTS[0].id): Line {
  const p = PRODUCTS.find((x) => x.id === item);
  return { key: nextKey++, item, name: "", qty: "1", rate: p ? String(p.price) : "" };
}

export function BillMaker({ lang }: { lang: Lang }) {
  const t = TOOLS_TEXT[lang];
  const b = t.bill;
  const [customer, setCustomer] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [type, setType] = useState<"cash" | "credit">("cash");
  const [lines, setLines] = useState<Line[]>(() => [newLine()]);
  const [paid, setPaid] = useState("");

  // Today's date, set on the client so the static page never ships a stale one.
  useEffect(() => setDate(new Date().toISOString().slice(0, 10)), []);

  const itemName = (l: Line) =>
    l.item === "custom" ? l.name.trim() || b.custom : PRODUCTS.find((p) => p.id === l.item)!.name[lang];
  const amount = (l: Line) => num(l.qty) * num(l.rate);
  const total = lines.reduce((s, l) => s + amount(l), 0);
  const received = type === "cash" && paid === "" ? total : num(paid);
  const balance = Math.max(0, total - received);

  function update(key: number, patch: Partial<Line>) {
    setLines((ls) =>
      ls.map((l) => {
        if (l.key !== key) return l;
        const next = { ...l, ...patch };
        if (patch.item && patch.item !== "custom") {
          next.rate = String(PRODUCTS.find((p) => p.id === patch.item)!.price);
        }
        return next;
      }),
    );
  }

  function printBill() {
    document.documentElement.dataset.print = "bill";
    window.print();
    delete document.documentElement.dataset.print;
  }

  const shareText = [
    `${BUSINESS.name} — ${b.msg}`,
    `${b.date}: ${date}`,
    customer.trim() ? `${b.customer}: ${customer.trim()}` : "",
    ...lines
      .filter((l) => amount(l) > 0)
      .map((l) => `• ${itemName(l)} × ${num(l.qty)} @ ${formatRs(num(l.rate))} = ${formatRs(amount(l))}`),
    `${b.total}: ${formatRs(total)}`,
    `${b.paid}: ${formatRs(received)}`,
    balance > 0 ? `${b.balance}: ${formatRs(balance)}` : "",
    `${b.type}: ${type === "cash" ? b.cash : b.credit}`,
  ]
    .filter(Boolean)
    .join("\n");

  const waTarget = phone.replace(/\D/g, "").replace(/^0/, "92");

  return (
    <section id="bill" className="scroll-mt-28 border-t border-line py-14 lg:py-16">
      <h2 className="text-2xl font-black tracking-tight text-ink sm:text-3xl [html[lang=ur]_&]:font-bold">{b.title}</h2>
      <p className="mt-2 max-w-[48ch] text-muted">{b.lead}</p>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
        {/* Form */}
        <div className="grid content-start gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label={b.customer} value={customer} onChange={setCustomer} />
            <TextField label={b.phone} value={phone} onChange={setPhone} inputMode="tel" latin />
            <TextField label={b.date} value={date} onChange={setDate} type="date" latin />
            <Segmented
              label={b.type}
              value={type}
              onChange={setType}
              options={[
                { value: "cash", label: b.cash },
                { value: "credit", label: b.credit },
              ]}
            />
          </div>

          <ul className="grid gap-3">
            {lines.map((l) => (
              <li key={l.key} className="grid grid-cols-2 gap-2 rounded-xl border border-line p-3 sm:grid-cols-[1.6fr_0.7fr_1fr_auto]">
                <div className="col-span-2 grid gap-2 sm:col-span-1">
                  <select
                    aria-label={b.item}
                    value={l.item}
                    onChange={(e) => update(l.key, { item: e.target.value })}
                    className="h-12 w-full rounded-xl border border-[#cfc8bc] bg-white px-3 font-semibold text-ink focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange"
                  >
                    {PRODUCTS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name[lang]}
                      </option>
                    ))}
                    <option value="custom">{b.custom}</option>
                  </select>
                  {l.item === "custom" && (
                    <input
                      aria-label={b.customName}
                      placeholder={b.customName}
                      value={l.name}
                      onChange={(e) => update(l.key, { name: e.target.value })}
                      className="h-12 w-full rounded-xl border border-[#cfc8bc] bg-white px-3 text-ink focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange"
                    />
                  )}
                </div>
                <input
                  aria-label={b.qty}
                  inputMode="decimal"
                  value={l.qty}
                  onChange={(e) => update(l.key, { qty: e.target.value.replace(/[^0-9.]/g, "") })}
                  className={inputClass}
                />
                <input
                  aria-label={b.rate}
                  inputMode="decimal"
                  value={l.rate}
                  onChange={(e) => update(l.key, { rate: e.target.value.replace(/[^0-9.]/g, "") })}
                  className={inputClass}
                />
                <button
                  type="button"
                  aria-label={b.remove}
                  disabled={lines.length === 1}
                  onClick={() => setLines((ls) => ls.filter((x) => x.key !== l.key))}
                  className="col-span-2 grid h-12 place-items-center rounded-xl border border-line text-muted hover:border-[#c0261b] hover:text-[#c0261b] disabled:opacity-40 disabled:hover:border-line disabled:hover:text-muted sm:col-span-1 sm:w-12"
                >
                  <MinusIcon className="size-5" />
                </button>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setLines((ls) => [...ls, newLine()])}
            className="flex h-12 items-center justify-center gap-2 rounded-xl border-[1.5px] border-dashed border-ink/40 font-bold text-ink hover:border-ink"
          >
            <PlusIcon className="size-5" />
            {b.addLine}
          </button>
          <TextField
            label={b.paid}
            value={paid}
            onChange={(v) => setPaid(v.replace(/[^0-9.]/g, ""))}
            inputMode="decimal"
            placeholder={type === "cash" ? String(total) : "0"}
            latin
          />
        </div>

        {/* Bill preview: this is what prints. */}
        <div className="self-start">
          <article id="bill-sheet" className="rounded-2xl border border-line bg-white p-6 shadow-[0_18px_40px_-18px_rgba(19,19,19,0.25)]">
            <header className="flex items-start justify-between gap-4 border-b-2 border-ink pb-4">
              <div>
                <Logo className="text-[14px]" />
                <p className="latin mt-2 text-sm text-muted">{BUSINESS.phoneDisplay}</p>
              </div>
              <div className="text-end">
                <p className="text-xl font-black text-ink">{b.heading}</p>
                <p className="latin text-sm text-muted">{date}</p>
                <p className={`mt-1 inline-block rounded-md px-2 py-0.5 text-xs font-bold ${type === "cash" ? "bg-green-wash text-green" : "bg-orange-wash text-orange-press"}`}>
                  {type === "cash" ? b.cash : b.credit}
                </p>
              </div>
            </header>
            {(customer || phone) && (
              <p className="mt-3 text-sm">
                <span className="text-muted">{b.customer}: </span>
                <span className="font-bold text-ink">{customer}</span>
                {phone && <span className="latin text-muted"> · {phone}</span>}
              </p>
            )}
            <table className="mt-4 w-full text-sm">
              <thead>
                <tr className="border-b border-line text-muted">
                  <th className="py-2 text-start font-semibold">{b.item}</th>
                  <th className="py-2 text-end font-semibold">{b.qty}</th>
                  <th className="py-2 text-end font-semibold">{b.rate}</th>
                  <th className="py-2 text-end font-semibold">{b.amount}</th>
                </tr>
              </thead>
              <tbody>
                {lines.map((l) => (
                  <tr key={l.key} className="border-b border-sand">
                    <td className="py-2 font-semibold text-ink">{itemName(l)}</td>
                    <td className="latin py-2 text-end">{num(l.qty)}</td>
                    <td className="latin py-2 text-end">{num(l.rate).toLocaleString("en-PK")}</td>
                    <td className="latin py-2 text-end font-bold">{amount(l).toLocaleString("en-PK")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <dl className="mt-4 grid gap-1 text-sm">
              <div className="flex justify-between">
                <dt className="font-bold text-ink">{b.total}</dt>
                <dd className="latin text-2xl font-black text-ink">{formatRs(total)}</dd>
              </div>
              <div className="flex justify-between text-muted">
                <dt>{b.paid}</dt>
                <dd className="latin font-bold">{formatRs(received)}</dd>
              </div>
              <div className={`flex justify-between ${balance > 0 ? "text-orange-press" : "text-green"}`}>
                <dt className="font-bold">{b.balance}</dt>
                <dd className="latin text-lg font-extrabold">{formatRs(balance)}</dd>
              </div>
            </dl>
            <p className="mt-5 border-t border-dashed border-line pt-3 text-center text-sm text-muted">{b.thanks}</p>
          </article>

          <div className="no-print mt-4 grid grid-cols-2 gap-3">
            <a
              href={waTarget.length >= 11 ? `https://wa.me/${waTarget}?text=${encodeURIComponent(shareText)}` : whatsappLink(shareText)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-green font-bold text-white hover:bg-green-deep"
            >
              <WhatsAppIcon className="size-5" />
              {t.common.share}
            </a>
            <button
              type="button"
              onClick={printBill}
              className="flex h-12 items-center justify-center gap-2 rounded-xl border-[1.5px] border-ink font-bold text-ink hover:bg-sand"
            >
              <PrintIcon className="size-5" />
              {t.common.print}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function TextField({
  label,
  value,
  onChange,
  type = "text",
  inputMode,
  placeholder,
  latin = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  inputMode?: "tel" | "decimal";
  placeholder?: string;
  latin?: boolean;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold text-ink-soft ur-tight">{label}</span>
      <input
        type={type}
        inputMode={inputMode}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={`mt-1.5 h-12 w-full min-w-0 rounded-xl border border-[#cfc8bc] bg-white px-3 text-lg text-ink focus:border-orange focus:outline-none focus:ring-2 focus:ring-orange ${latin ? "latin" : ""}`}
      />
    </label>
  );
}

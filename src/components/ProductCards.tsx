import Image from "next/image";
import Link from "next/link";
import { DICT, formatRs, whatsappLink, type Lang } from "@/lib/site";
import { getCatalog } from "@/lib/catalog";
import { ProductArt } from "./ProductArt";
import { WhatsAppIcon } from "./Icons";

// Product catalogue in the "mandi board" style: one tall colour card per
// product in the brand's bag green, wave orange and logo black.
const CARD: Record<string, { bg: string; tag: string; price: string; ghost: string; solid: string }> = {
  "dairy-feed": {
    bg: "bg-green text-white",
    tag: "bg-white/15",
    price: "text-white",
    ghost: "border-white/70 hover:bg-white/10",
    solid: "bg-white text-ink hover:bg-orange-wash",
  },
  "fatty-fat": {
    bg: "bg-orange text-ink",
    tag: "bg-ink/10",
    price: "text-ink",
    ghost: "border-ink/70 hover:bg-ink/5",
    solid: "bg-ink text-white hover:bg-ink-soft",
  },
  "cow-mat": {
    bg: "bg-ink text-white",
    tag: "bg-white/12",
    price: "text-orange-hi",
    ghost: "border-white/60 hover:bg-white/10",
    solid: "bg-orange text-ink hover:bg-orange-hi",
  },
};

export async function ProductCards({ lang }: { lang: Lang }) {
  const t = DICT[lang];
  const { products } = await getCatalog();
  return (
    <div className="grid gap-4 md:grid-cols-3 md:gap-5">
      {products.map((p) => {
        const c = CARD[p.id];
        const chip = p.kind === "mat" ? p.specs[1]?.value : p.specs[0]?.value;
        const message = `${t.order.msg}\n• ${p.name[lang]} — ${formatRs(p.price)} / ${p.unit[lang]}`;
        return (
          <article key={p.id} className={`flex flex-col rounded-[2rem] p-5 sm:p-6 ${c.bg}`}>
            <div className="flex items-start justify-between gap-3">
              <span className={`rounded-full px-3 py-0.5 text-sm font-bold ${c.tag}`}>{p.purpose[lang]}</span>
              {chip && (
                <span className="latin shrink-0 rounded-full border-[1.5px] border-current px-2.5 py-1.5 text-xs font-black uppercase opacity-85">
                  {chip}
                </span>
              )}
            </div>
            <h3 className="mt-2 text-3xl font-black tracking-[-0.03em] [html[lang=ur]_&]:font-bold [html[lang=ur]_&]:leading-[1.8] [html[lang=ur]_&]:tracking-normal">
              <Link href={`/${lang}/products/${p.id}`} className="rounded-lg hover:underline hover:decoration-2 hover:underline-offset-8">
                {p.name[lang]}
              </Link>
            </h3>
            <Link href={`/${lang}/products/${p.id}`} tabIndex={-1} aria-hidden className="relative my-2 flex h-64 items-end justify-center">
              <span className="absolute bottom-1 h-6 w-3/5 rounded-[50%] bg-[radial-gradient(closest-side,rgb(0_0_0/0.45),transparent)]" />
              {p.photo ? (
                <Image src={p.photo} alt="" width={900} height={1024} sizes="(min-width: 768px) 30vw, 80vw" className="relative h-[17rem] w-auto translate-y-3 object-contain" />
              ) : (
                <ProductArt product={p} className="relative h-56 w-auto" />
              )}
            </Link>
            <div className="mt-auto flex items-end justify-between gap-3 pt-2">
              <p className={`latin text-5xl font-black leading-none tracking-[-0.05em] ${c.price}`}>{formatRs(p.price)}</p>
              <p className="text-sm opacity-80">
                {t.products.per} {p.unit[lang]}
              </p>
            </div>
            <div className="mt-5 grid grid-cols-[1fr_1.3fr] gap-2">
              <Link
                href={`/${lang}/products/${p.id}`}
                className={`flex h-12 items-center justify-center rounded-xl border-[1.5px] px-2 text-[15px] font-bold transition-colors ${c.ghost}`}
              >
                {t.products.details}
              </Link>
              <a
                href={whatsappLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex h-12 items-center justify-center gap-2 rounded-xl px-2 text-[15px] font-bold transition-colors ${c.solid}`}
              >
                <WhatsAppIcon className="size-5 shrink-0" />
                {t.order.cta}
              </a>
            </div>
          </article>
        );
      })}
    </div>
  );
}

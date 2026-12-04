import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BUSINESS, DICT, PRODUCTS, formatRs, isLang, whatsappLink, type Lang, type Product } from "@/lib/site";
import { TOOLS_TEXT } from "@/lib/tools-text";
import { OrderSlip } from "@/components/OrderSlip";
import { ProductArt } from "@/components/ProductArt";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { ArrowIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { Wave } from "@/components/Logo";
import { HeroVideo } from "@/components/HeroVideo";
import { Ticker } from "@/components/Ticker";
import { VideoStage } from "@/components/VideoStage";
import signWall from "../../../public/brand/sign-wall.jpg";
import farmWall from "../../../public/brand/farm-wall.jpg";

// Each product owns a full colour field from the brand: bag green, wave orange, logo black.
const BANDS: Record<string, { bg: string; text: string; sub: string; chip: string; price: string; btn: string }> = {
  "dairy-feed": {
    bg: "bg-green",
    text: "text-white",
    sub: "text-white/80",
    chip: "bg-white/12 text-white",
    price: "text-white",
    btn: "bg-white text-green-deep hover:bg-orange-wash",
  },
  "fatty-fat": {
    bg: "bg-orange",
    text: "text-ink",
    sub: "text-ink/75",
    chip: "bg-ink/10 text-ink",
    price: "text-ink",
    btn: "bg-ink text-white hover:bg-ink-soft",
  },
  "cow-mat": {
    bg: "bg-ink",
    text: "text-white",
    sub: "text-white/70",
    chip: "bg-white/10 text-white",
    price: "text-orange-hi",
    btn: "bg-orange text-ink hover:bg-orange-hi",
  },
};

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = DICT[lang];
  const tools = TOOLS_TEXT[lang];

  const clips = [
    { src: "/media/feeding.mp4", title: t.videos.clips[0] },
    { src: "/media/mill.mp4", title: t.videos.clips[1] },
    { src: "/media/promo-vertical.mp4", title: t.videos.clips[2], tall: true },
    { src: "/media/story-buffalo.mp4", title: t.videos.clips[3] },
    { src: "/media/story-mill.mp4", title: t.videos.clips[4] },
  ];

  return (
    <>
      <SiteHeader lang={lang} />

      <main>
        {/* HERO — the farm at golden hour, the promise, and the working order slip. */}
        <section className="relative isolate overflow-hidden bg-ink text-white">
          <Image
            src={farmWall}
            alt=""
            fill
            priority
            sizes="100vw"
            placeholder="blur"
            className="-z-20 object-cover"
          />
          <div className="absolute inset-0 -z-20">
            <HeroVideo src="/media/feeding.mp4" poster="/brand/farm-wall.jpg" />
          </div>
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(19,19,19,0.94)_0%,rgba(19,19,19,0.78)_45%,rgba(19,19,19,0.35)_100%)] rtl:bg-[linear-gradient(-100deg,rgba(19,19,19,0.94)_0%,rgba(19,19,19,0.78)_45%,rgba(19,19,19,0.35)_100%)]"
          />
          <div className="mx-auto grid min-h-[calc(100svh-4.5rem)] max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-20">
            <div>
              <h1 className="max-w-[12ch] text-[2.9rem] font-black leading-[0.98] tracking-[-0.04em] sm:text-7xl lg:text-[5.6rem] [html[lang=ur]_&]:max-w-[13ch] [html[lang=ur]_&]:text-[2.6rem] [html[lang=ur]_&]:font-bold [html[lang=ur]_&]:leading-[1.55] [html[lang=ur]_&]:tracking-normal sm:[html[lang=ur]_&]:text-6xl lg:[html[lang=ur]_&]:text-[4.2rem]">
                {t.hero.title}
              </h1>
              <div className="mt-6 flex items-center gap-4">
                <Wave className="wave-in h-10 w-28 shrink-0 rtl:-scale-x-100 sm:h-12 sm:w-36" />
                <p className="text-xl font-extrabold text-orange-hi sm:text-2xl">{t.hero.tagline}</p>
              </div>
              <p className="mt-6 max-w-[46ch] text-lg text-white/80">{t.hero.lead}</p>
              <a href={`tel:${BUSINESS.phoneTel}`} className="group mt-9 inline-flex items-center gap-4 rounded-2xl">
                <span className="grid size-14 place-items-center rounded-full bg-orange text-ink transition-transform duration-300 group-hover:scale-105">
                  <PhoneIcon className="size-6" />
                </span>
                <span>
                  <span className="block text-sm text-white/60">{t.contact.phone}</span>
                  <span className="latin block text-3xl font-black tracking-tight sm:text-4xl">{BUSINESS.phoneDisplay}</span>
                </span>
              </a>
            </div>
            <div id="order" className="scroll-mt-24">
              <OrderSlip lang={lang} />
            </div>
          </div>
        </section>

        <Ticker lang={lang} />

        {/* PRODUCTS — one colour field per product, prices at poster scale. */}
        <section id="products" className="scroll-mt-20">
          <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-4 pb-12 pt-20 sm:px-6 lg:pt-28">
            <div>
              <h2 className="text-4xl font-black tracking-[-0.03em] text-ink sm:text-6xl [html[lang=ur]_&]:font-bold [html[lang=ur]_&]:tracking-normal">
                {t.products.title}
              </h2>
              <p className="mt-3 max-w-[52ch] text-lg text-muted">{t.products.lead}</p>
            </div>
            <Link
              href={`/${lang}/rates`}
              className="flex items-center gap-2 rounded-lg font-bold text-ink underline decoration-orange decoration-[3px] underline-offset-[6px] hover:text-orange-press"
            >
              {t.nav.rates}
              <ArrowIcon className="size-5 rtl:-scale-x-100" />
            </Link>
          </div>
          {PRODUCTS.map((p, i) => (
            <ProductBand key={p.id} product={p} lang={lang} flip={i % 2 === 1} />
          ))}
        </section>

        {/* VIDEOS */}
        <section className="bg-ink text-white">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <h2 className="max-w-[16ch] text-4xl font-black tracking-[-0.03em] sm:text-6xl [html[lang=ur]_&]:font-bold [html[lang=ur]_&]:tracking-normal">
                {t.videos.title}
              </h2>
              <p className="max-w-[40ch] text-white/70">{t.videos.lead}</p>
            </div>
            <VideoStage clips={clips} playLabel={t.videos.play} />
          </div>
        </section>

        {/* HOW TO ORDER — three moves, numbers at display size. */}
        <section className="bg-sand">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
            <h2 className="text-4xl font-black tracking-[-0.03em] text-ink sm:text-5xl [html[lang=ur]_&]:font-bold [html[lang=ur]_&]:tracking-normal">
              {t.steps.title}
            </h2>
            <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
              {t.steps.items.map((step, i) => (
                <li key={step} className="border-t-[3px] border-ink pt-5">
                  <span className="latin block text-7xl font-black leading-none tracking-[-0.05em] text-orange sm:text-8xl">
                    {i + 1}
                  </span>
                  <p className="mt-4 max-w-[22ch] text-xl font-bold text-ink">{step}</p>
                </li>
              ))}
            </ol>
            <a
              href="#order"
              className="mt-12 inline-flex h-14 items-center gap-3 rounded-xl bg-ink px-7 text-lg font-bold text-white hover:bg-ink-soft"
            >
              {t.slip.title}
              <ArrowIcon className="size-5 -rotate-90" />
            </a>
          </div>
        </section>

        {/* WHY US — beside the brand on the farm wall. */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:py-28">
          <div>
            <h2 className="text-4xl font-black tracking-[-0.03em] text-ink sm:text-5xl [html[lang=ur]_&]:font-bold [html[lang=ur]_&]:tracking-normal">
              {t.why.title}
            </h2>
            <p className="mt-4 max-w-[40ch] text-lg text-muted">{t.why.lead}</p>
            <dl className="mt-10 grid gap-x-10 sm:grid-cols-2">
              {t.why.items.map((item) => (
                <div key={item.t} className="border-t-[3px] border-orange py-5">
                  <dt className="text-xl font-extrabold text-ink">{item.t}</dt>
                  <dd className="mt-1.5 text-muted">{item.d}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem]">
              <Image
                src={signWall}
                alt="SA Dairies — Dairies & Feeds sign on a farm wall, with milk cans and cattle"
                fill
                sizes="(min-width: 1024px) 580px, 100vw"
                placeholder="blur"
                className="object-cover"
              />
            </div>
            <div aria-hidden className="absolute -bottom-4 inset-x-10 h-4 rounded-b-xl bg-orange" />
          </div>
        </section>

        {/* TOOLS — a dark band of four big links. */}
        <section className="bg-green-deep text-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:items-center lg:py-24">
            <div>
              <h2 className="text-4xl font-black tracking-[-0.03em] sm:text-5xl [html[lang=ur]_&]:font-bold [html[lang=ur]_&]:tracking-normal">
                {t.toolsBand.title}
              </h2>
              <p className="mt-4 max-w-[40ch] text-lg text-white/75">{t.toolsBand.lead}</p>
            </div>
            <ul className="divide-y divide-white/15 border-y border-white/15">
              {[
                { id: "feed", label: tools.feed.title, sub: tools.feed.lead },
                { id: "mats", label: tools.mat.title, sub: tools.mat.lead },
                { id: "milk", label: tools.milk.title, sub: tools.milk.lead },
                { id: "bill", label: tools.bill.title, sub: tools.bill.lead },
              ].map((x) => (
                <li key={x.id}>
                  <Link
                    href={`/${lang}/tools#${x.id}`}
                    className="group flex items-center justify-between gap-6 py-5 transition-colors hover:text-orange-hi"
                  >
                    <span>
                      <span className="block text-xl font-extrabold sm:text-2xl">{x.label}</span>
                      <span className="mt-1 block text-sm text-white/65">{x.sub}</span>
                    </span>
                    <span className="grid size-12 shrink-0 place-items-center rounded-full border border-white/25 transition-all group-hover:border-orange group-hover:bg-orange group-hover:text-ink">
                      <ArrowIcon className="size-5 rtl:-scale-x-100" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <SiteFooter lang={lang} />
    </>
  );
}

function ProductBand({ product: p, lang, flip }: { product: Product; lang: Lang; flip: boolean }) {
  const t = DICT[lang];
  const c = BANDS[p.id];
  const message = `${t.order.msg}\n• ${p.name[lang]} — ${formatRs(p.price)} / ${p.unit[lang]}`;
  return (
    <article className={`${c.bg} ${c.text} overflow-hidden`}>
      <div
        className={`mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-20 ${
          flip ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div className="relative flex justify-center">
          <div aria-hidden className="absolute inset-x-6 bottom-2 top-10 rounded-full bg-white/10 blur-2xl" />
          <ProductArt product={p} className="relative h-72 w-auto drop-shadow-[0_24px_30px_rgba(0,0,0,0.25)] sm:h-80 lg:h-[26rem]" />
        </div>
        <div>
          <h3 className="text-4xl font-black tracking-[-0.03em] sm:text-6xl [html[lang=ur]_&]:font-bold [html[lang=ur]_&]:leading-[1.5] [html[lang=ur]_&]:tracking-normal">
            {p.name[lang]}
          </h3>
          <p className="mt-2 text-xl font-bold sm:text-2xl">{p.purpose[lang]}</p>
          <p className={`mt-4 max-w-[48ch] text-lg ${c.sub}`}>{p.description[lang]}</p>
          <dl className="mt-6 flex flex-wrap gap-2">
            {p.specs.map((s) => (
              <div key={s.label.en} className={`flex items-baseline gap-2 rounded-lg px-3 py-2 text-sm ${c.chip}`}>
                <dt className="opacity-80">{s.label[lang]}</dt>
                <dd className="latin font-extrabold">{s.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap items-end gap-x-8 gap-y-5">
            <p className={`latin text-6xl font-black leading-none tracking-[-0.045em] sm:text-7xl lg:text-8xl ${c.price}`}>
              {formatRs(p.price)}
              <span className="ms-2 align-baseline font-[family-name:var(--font-urdu)] text-lg font-bold tracking-normal opacity-80">
                / {p.unit[lang]}
              </span>
            </p>
            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex h-14 items-center gap-2 rounded-xl px-6 text-lg font-bold transition-colors ${c.btn}`}
            >
              <WhatsAppIcon className="size-6" />
              {t.order.cta}
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

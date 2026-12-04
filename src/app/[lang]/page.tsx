import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BUSINESS, DICT, PRODUCTS, formatRs, isLang, whatsappLink } from "@/lib/site";
import { OrderSlip } from "@/components/OrderSlip";
import { ProductArt } from "@/components/ProductArt";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { ArrowIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { Wave } from "@/components/Logo";
import signWall from "../../../public/brand/sign-wall.jpg";
import farmWall from "../../../public/brand/farm-wall.jpg";

const VIDEOS = [
  { src: "/media/promo-vertical.mp4", tall: true },
  { src: "/media/feeding.mp4" },
  { src: "/media/mill.mp4" },
  { src: "/media/story-buffalo.mp4" },
  { src: "/media/story-mill.mp4" },
];

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = DICT[lang];

  return (
    <>
      <SiteHeader lang={lang} />

      <main>
        {/* Hero: brand promise on one side, the working order on the other. */}
        <section className="relative bg-white">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-10 sm:px-6 md:pt-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:pb-20">
            <div>
              <h1 className="max-w-[14ch] text-[2.5rem] font-black leading-[1.05] tracking-[-0.035em] text-ink sm:text-6xl lg:text-[4.25rem] [html[lang=ur]_&]:max-w-[16ch] [html[lang=ur]_&]:font-bold [html[lang=ur]_&]:leading-[1.6] [html[lang=ur]_&]:tracking-normal">
                {t.hero.title}
              </h1>
              <div className="mt-5 flex items-center gap-3">
                <Wave className="h-6 w-16 shrink-0 rtl:-scale-x-100" />
                <p className="text-xl font-bold text-orange-press sm:text-2xl">{t.hero.tagline}</p>
              </div>
              <p className="mt-6 max-w-[50ch] text-lg text-muted">{t.hero.lead}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a href={`tel:${BUSINESS.phoneTel}`} className="group flex items-center gap-3 rounded-xl">
                  <span className="grid size-12 place-items-center rounded-full bg-orange text-ink transition-colors group-hover:bg-orange-hi">
                    <PhoneIcon className="size-5" />
                  </span>
                  <span className="latin text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                    {BUSINESS.phoneDisplay}
                  </span>
                </a>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg px-1 font-bold text-green underline decoration-green/30 decoration-2 underline-offset-4 hover:decoration-green"
                >
                  <WhatsAppIcon className="size-5" />
                  {t.whatsappCta}
                </a>
              </div>
            </div>
            <OrderSlip lang={lang} />
          </div>
          <div className="wall-stripe" aria-hidden />
        </section>

        {/* The brand on the farm wall. */}
        <div className="relative h-[52vw] max-h-[620px] min-h-[260px] overflow-hidden bg-sand">
          <Image
            src={signWall}
            alt="SA Dairies — Dairies & Feeds sign on a farm wall, with milk cans and cattle"
            fill
            sizes="100vw"
            placeholder="blur"
            className="object-cover object-[70%_40%]"
          />
        </div>

        {/* Products: a spec sheet, one row per item. */}
        <section id="products" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 lg:py-28">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-black tracking-tight text-ink sm:text-5xl [html[lang=ur]_&]:font-bold">
                {t.products.title}
              </h2>
              <p className="mt-2 max-w-[56ch] text-muted">{t.products.lead}</p>
            </div>
            <Link
              href={`/${lang}/rates`}
              className="flex items-center gap-2 rounded-lg font-bold text-ink underline decoration-orange decoration-2 underline-offset-4 hover:text-orange-press"
            >
              {t.nav.rates}
              <ArrowIcon className="size-5 rtl:-scale-x-100" />
            </Link>
          </div>

          <ul className="mt-10 border-t-[3px] border-ink">
            {PRODUCTS.map((p) => (
              <li
                key={p.id}
                className="grid items-center gap-6 border-b border-line py-8 sm:grid-cols-[150px_1fr] lg:grid-cols-[190px_1fr_auto] lg:gap-10"
              >
                <ProductArt product={p} className="mx-auto h-44 w-auto sm:mx-0 lg:h-52" />
                <div>
                  <p className="inline-block rounded-md bg-orange-wash px-2 py-0.5 text-sm font-bold text-orange-press">
                    {t.products.purpose}: {p.purpose[lang]}
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold text-ink sm:text-3xl">{p.name[lang]}</h3>
                  <p className="mt-2 max-w-[54ch] text-muted">{p.description[lang]}</p>
                  <dl className="mt-4 flex flex-wrap gap-2">
                    {p.specs.map((s) => (
                      <div key={s.label.en} className="flex items-baseline gap-2 rounded-md bg-sand px-3 py-1.5 text-sm">
                        <dt className="text-muted">{s.label[lang]}</dt>
                        <dd className="latin font-bold text-ink">{s.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="flex items-baseline gap-2 sm:col-start-2 lg:col-start-auto lg:block lg:text-end">
                  <p className="latin text-3xl font-black tracking-tight text-ink lg:text-4xl">{formatRs(p.price)}</p>
                  <p className="text-muted">
                    {t.products.per} {p.unit[lang]}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Videos from the farm and the mill. Nothing downloads until play. */}
        <section className="bg-ink text-white">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
            <h2 className="text-3xl font-black tracking-tight sm:text-5xl [html[lang=ur]_&]:font-bold">
              {t.videos.title}
            </h2>
            <p className="mt-3 max-w-[50ch] text-white/70">{t.videos.lead}</p>
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-[0.75fr_1fr_1fr] lg:grid-rows-2">
              {VIDEOS.map((v) => (
                <video
                  key={v.src}
                  controls
                  playsInline
                  preload="metadata"
                  src={`${v.src}#t=2`}
                  aria-label={t.videos.play}
                  className={`w-full rounded-xl bg-ink-soft object-cover ${
                    v.tall ? "aspect-[9/16] sm:row-span-2 lg:aspect-auto lg:h-full" : "aspect-video"
                  }`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* How to order */}
        <section className="bg-sand">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
            <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl [html[lang=ur]_&]:font-bold">
              {t.steps.title}
            </h2>
            <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
              {t.steps.items.map((step, i) => (
                <li key={step} className="relative flex gap-4 md:block">
                  <span className="latin grid size-12 shrink-0 place-items-center rounded-full bg-orange text-lg font-black text-ink ring-8 ring-sand">
                    {i + 1}
                  </span>
                  {i < t.steps.items.length - 1 && (
                    <span
                      aria-hidden
                      className="absolute top-6 hidden h-0.5 w-[calc(100%-3rem)] bg-[repeating-linear-gradient(90deg,#131313_0_8px,transparent_8px_14px)] md:block ltr:left-14 rtl:right-14"
                    />
                  )}
                  <p className="text-lg font-bold text-ink md:mt-5 md:max-w-[24ch]">{step}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Why us, beside the farm. */}
        <section className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
          <div>
            <h2 className="text-3xl font-black tracking-tight text-ink sm:text-4xl [html[lang=ur]_&]:font-bold">
              {t.why.title}
            </h2>
            <p className="mt-3 max-w-[40ch] text-lg text-muted">{t.why.lead}</p>
            <dl className="mt-8 grid gap-x-8 sm:grid-cols-2">
              {t.why.items.map((item) => (
                <div key={item.t} className="border-t-2 border-orange py-5">
                  <dt className="text-xl font-extrabold text-ink">{item.t}</dt>
                  <dd className="mt-1 text-muted">{item.d}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sand">
            <Image
              src={farmWall}
              alt="Cattle shed with the SA Dairies sign, a feed tub and a milk can"
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              placeholder="blur"
              className="object-cover"
            />
          </div>
        </section>
      </main>

      <SiteFooter lang={lang} />
    </>
  );
}

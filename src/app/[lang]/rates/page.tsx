import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BUSINESS, DICT, PRODUCTS, formatRs, isLang, whatsappLink } from "@/lib/site";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { PrintButton } from "@/components/PrintButton";
import { WhatsAppIcon } from "@/components/Icons";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return { title: DICT[lang].rates.title, description: DICT[lang].rates.lead };
}

export default async function RatesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = DICT[lang];

  const shareText = [
    t.rates.shareText,
    ...PRODUCTS.map((p) => `• ${p.name[lang]}: ${formatRs(p.price)} / ${p.unit[lang]}`),
    `${t.contact.phone}: ${BUSINESS.phoneDisplay}`,
    "https://sadairiesandfeed.com",
  ].join("\n");

  return (
    <>
      <SiteHeader lang={lang} path="/rates" />
      <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
        <h1 className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl [html[lang=ur]_&]:leading-[1.7]">
          {t.rates.title}
        </h1>
        <p className="mt-3 max-w-[56ch] text-muted">{t.rates.lead}</p>

        <table className="mt-10 w-full border-collapse text-start">
          <thead>
            <tr className="border-b-2 border-ink text-sm text-muted">
              <th scope="col" className="py-3 text-start font-semibold">{t.rates.item}</th>
              <th scope="col" className="py-3 text-start font-semibold">{t.rates.unit}</th>
              <th scope="col" className="py-3 text-end font-semibold">{t.rates.price}</th>
            </tr>
          </thead>
          <tbody>
            {PRODUCTS.map((p) => (
              <tr key={p.id} className="border-b border-line">
                <th scope="row" className="py-5 text-start">
                  <span className="block text-lg font-extrabold text-ink">{p.name[lang]}</span>
                  <span className="latin text-sm text-muted">
                    {p.specs.map((s) => s.value).join(" · ")}
                  </span>
                </th>
                <td className="py-5 text-muted">{p.unit[lang]}</td>
                <td className="latin py-5 text-end text-2xl font-extrabold tracking-tight text-ink">
                  {formatRs(p.price)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="no-print mt-10 flex flex-wrap gap-3">
          <a
            href={whatsappLink(shareText)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 items-center gap-2 rounded-xl bg-green px-5 font-bold text-white hover:bg-green-deep"
          >
            <WhatsAppIcon className="size-5" />
            {t.rates.share}
          </a>
          <PrintButton label={t.rates.print} />
          <Link
            href={`/${lang}`}
            className="flex h-12 items-center rounded-xl bg-orange px-5 font-bold text-ink hover:bg-orange-hi"
          >
            {t.rates.order}
          </Link>
        </div>
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLang } from "@/lib/site";
import { TOOLS_TEXT } from "@/lib/tools-text";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { FeedCalculator } from "@/components/tools/FeedCalculator";
import { MatCalculator } from "@/components/tools/MatCalculator";
import { MilkCalculator } from "@/components/tools/MilkCalculator";
import { BillMaker } from "@/components/tools/BillMaker";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return { title: TOOLS_TEXT[lang].title, description: TOOLS_TEXT[lang].lead };
}

export default async function ToolsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = TOOLS_TEXT[lang];
  const jump = [
    { id: "feed", label: t.feed.title },
    { id: "mats", label: t.mat.title },
    { id: "milk", label: t.milk.title },
    { id: "bill", label: t.bill.title },
  ];

  return (
    <>
      <SiteHeader lang={lang} path="/tools" />
      <div className="no-print bg-green-deep text-white">
        <div className="mx-auto max-w-6xl px-4 pb-12 pt-14 sm:px-6 lg:pt-20">
          <h1 className="text-5xl font-black tracking-[-0.04em] sm:text-7xl [html[lang=ur]_&]:font-bold [html[lang=ur]_&]:leading-[1.5] [html[lang=ur]_&]:tracking-normal">
            {t.title}
          </h1>
          <p className="mt-4 max-w-[60ch] text-lg text-white/75">{t.lead}</p>
          <nav aria-label={t.jump} className="mt-10 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {jump.map((j, i) => (
              <a
                key={j.id}
                href={`#${j.id}`}
                className="group flex items-center gap-4 rounded-xl border border-white/20 px-4 py-4 font-bold transition-colors hover:border-orange hover:bg-orange hover:text-ink"
              >
                <span className="latin text-3xl font-black leading-none text-orange-hi group-hover:text-ink">{i + 1}</span>
                {j.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
      <main className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
        <div>
          <FeedCalculator lang={lang} />
          <MatCalculator lang={lang} />
          <MilkCalculator lang={lang} />
          <BillMaker lang={lang} />
        </div>
      </main>
      <SiteFooter lang={lang} />
    </>
  );
}

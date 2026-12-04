import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Plus_Jakarta_Sans } from "next/font/google";
import { isLang } from "@/lib/site";
import { TOOLS_TEXT } from "@/lib/tools-text";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { FeedBalancer } from "@/components/tools/FeedBalancer";
import { FeedCalculator } from "@/components/tools/FeedCalculator";
import { MatCalculator } from "@/components/tools/MatCalculator";
import { MilkCalculator } from "@/components/tools/MilkCalculator";
import { BillMaker } from "@/components/tools/BillMaker";

// The tools use the Google Stitch "Custom Ration" look: Plus Jakarta Sans,
// deep green primary, white cards on a pale blue-white surface.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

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
    { id: "balance", label: t.balance.title },
    { id: "feed", label: t.feed.title },
    { id: "mats", label: t.mat.title },
    { id: "milk", label: t.milk.title },
    { id: "bill", label: t.bill.title },
  ];

  return (
    <>
      <SiteHeader lang={lang} path="/tools" />
      <div className={`stitch ${jakarta.variable} bg-st-surface`}>
        <div className="no-print bg-st-primary text-white">
          <div className="mx-auto max-w-6xl px-4 pb-10 pt-12 sm:px-6 lg:pt-16">
            <h1 className="text-[2.5rem] font-extrabold leading-[1.1] tracking-[-0.03em] sm:text-6xl [html[lang=ur]_&]:font-bold [html[lang=ur]_&]:leading-[1.6] [html[lang=ur]_&]:tracking-normal">
              {t.title}
            </h1>
            <p className="mt-3 max-w-[60ch] text-st-on-primary-c">{t.lead}</p>
            <nav aria-label={t.jump} className="-mx-4 mt-8 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
              {jump.map((j, i) => (
                <a
                  key={j.id}
                  href={`#${j.id}`}
                  className="flex shrink-0 items-center gap-2.5 rounded-full bg-st-primary-c py-2 pe-4 ps-2 text-sm font-bold transition-colors hover:bg-st-primary-fixed hover:text-st-primary"
                >
                  <span className="latin grid size-7 place-items-center rounded-full bg-st-secondary-c text-xs font-extrabold text-st-on">
                    {i + 1}
                  </span>
                  {j.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
        <main className="mx-auto max-w-6xl px-3 pb-10 pt-2 sm:px-6">
          <FeedBalancer lang={lang} />
          <FeedCalculator lang={lang} />
          <MatCalculator lang={lang} />
          <MilkCalculator lang={lang} />
          <BillMaker lang={lang} />
        </main>
      </div>
      <SiteFooter lang={lang} />
    </>
  );
}

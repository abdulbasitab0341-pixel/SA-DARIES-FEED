import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Montserrat, Noto_Nastaliq_Urdu } from "next/font/google";
import { DICT, LANGS, dirOf, isLang } from "@/lib/site";
import { getCatalog } from "@/lib/catalog";
import { CatalogProvider } from "@/components/CatalogProvider";
import "../globals.css";

// Montserrat: the geometric heavy sans the SA Dairies wordmark is set in.
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const nastaliq = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  variable: "--font-nastaliq",
  display: "swap",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export const viewport: Viewport = { themeColor: "#ffffff" };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = DICT[lang];
  return {
    metadataBase: new URL("https://sadairiesandfeed.com"),
    title: {
      default: `SA Dairies & Feeds — ${t.hero.title}`,
      template: "%s · SA Dairies & Feeds",
    },
    description: t.hero.lead,
    alternates: { languages: { ur: "/ur", en: "/en" } },
  };
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const catalog = await getCatalog();
  return (
    <html
      lang={lang}
      dir={dirOf(lang)}
      className={`${montserrat.variable} ${nastaliq.variable}`}
    >
      <body className="min-h-dvh bg-paper antialiased">
        <CatalogProvider value={catalog}>{children}</CatalogProvider>
      </body>
    </html>
  );
}

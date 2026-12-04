import Link from "next/link";
import { BUSINESS, DICT, whatsappLink, type Lang } from "@/lib/site";
import { TOOLS_TEXT } from "@/lib/tools-text";
import { PhoneIcon, PinIcon, WhatsAppIcon } from "./Icons";
import { Logo } from "./Logo";

export function SiteHeader({ lang, path = "" }: { lang: Lang; path?: string }) {
  const t = DICT[lang];
  const other: Lang = lang === "ur" ? "en" : "ur";
  const navLink =
    "shrink-0 rounded-lg px-3 py-1.5 font-semibold text-ink-soft hover:bg-sand hover:text-ink";
  return (
    <header className="no-print sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6 md:h-[4.5rem]">
        <Link href={`/${lang}`} className="rounded-lg" aria-label={BUSINESS.name}>
          <Logo className="text-[15px] md:text-[17px]" />
        </Link>

        <nav className="ms-auto hidden items-center gap-1 text-[15px] md:flex">
          <Link href={`/${lang}#products`} className={navLink}>
            {t.nav.products}
          </Link>
          <Link href={`/${lang}/rates`} className={navLink}>
            {t.nav.rates}
          </Link>
          <Link href={`/${lang}/tools`} className={navLink}>
            {TOOLS_TEXT[lang].nav}
          </Link>
          <Link href={`/${lang}#contact`} className={navLink}>
            {t.nav.contact}
          </Link>
        </nav>

        <Link
          href={`/${other}${path}`}
          hrefLang={other}
          lang={other}
          className="ms-auto rounded-lg border border-line px-3 py-1.5 text-sm font-semibold text-ink hover:border-ink md:ms-0"
        >
          {t.switchTo}
        </Link>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.whatsappCta}
          className="flex h-10 items-center gap-2 rounded-xl bg-green px-3 text-sm font-bold text-white hover:bg-green-deep"
        >
          <WhatsAppIcon className="size-5" />
          <span className="hidden sm:inline">{t.whatsappCta}</span>
        </a>
      </div>
      <nav className="flex gap-1 overflow-x-auto px-3 pb-2 text-sm md:hidden">
        <Link href={`/${lang}#products`} className={navLink}>
          {t.nav.products}
        </Link>
        <Link href={`/${lang}/rates`} className={navLink}>
          {t.nav.rates}
        </Link>
        <Link href={`/${lang}/tools`} className={navLink}>
          {TOOLS_TEXT[lang].nav}
        </Link>
        <Link href={`/${lang}#contact`} className={navLink}>
          {t.nav.contact}
        </Link>
      </nav>
    </header>
  );
}

export function SiteFooter({ lang }: { lang: Lang }) {
  const t = DICT[lang];
  return (
    <footer id="contact" className="scroll-mt-24 bg-ink text-white">
      <div className="wall-stripe" aria-hidden />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{t.contact.title}</h2>
          <p className="mt-3 max-w-[48ch] text-white/75">{t.contact.lead}</p>
          <div className="no-print mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-14 items-center gap-2 rounded-xl bg-green px-6 text-lg font-bold text-white hover:bg-green-deep"
            >
              <WhatsAppIcon className="size-6" />
              {t.whatsappCta}
            </a>
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="flex h-14 items-center gap-2 rounded-xl border-[1.5px] border-white/30 px-6 text-lg font-bold text-white hover:border-orange hover:text-orange-hi"
            >
              <PhoneIcon className="size-5" />
              {t.hero.call}
            </a>
          </div>
        </div>
        <dl className="grid content-start gap-6 md:border-s md:border-white/10 md:ps-10">
          <div>
            <dt className="text-sm text-white/60">{t.contact.phone}</dt>
            <dd className="latin mt-1 text-2xl font-extrabold">
              <a href={`tel:${BUSINESS.phoneTel}`} className="hover:text-orange-hi">
                {BUSINESS.phoneDisplay}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-white/60">{t.contact.city}</dt>
            <dd className="mt-1 flex items-center gap-2 text-xl font-bold">
              <PinIcon className="size-5 text-orange" />
              {BUSINESS.city[lang]}
            </dd>
          </div>
        </dl>
      </div>
      <p
        aria-hidden
        dir="ltr"
        className="outline-type latin select-none overflow-hidden whitespace-nowrap px-4 text-center text-[19vw] font-black leading-[0.85] tracking-[-0.06em] lg:text-[15rem]"
      >
        SA Dairies
      </p>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-6">
          <Logo tone="light" className="text-[13px]" />
          <p className="latin text-sm text-white/55">
            © {new Date().getFullYear()} {BUSINESS.name} ·{" "}
            <span className="font-[family-name:var(--font-urdu)]">{t.footer.rights}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

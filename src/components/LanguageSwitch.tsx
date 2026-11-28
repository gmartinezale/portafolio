import Link from "next/link";
import { homePath, locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";

interface LanguageSwitchProps {
  current: Locale;
  labels: Dictionary["languageSwitch"];
}

export default function LanguageSwitch({ current, labels }: LanguageSwitchProps) {
  return (
    <nav
      aria-label={labels.navLabel}
      className="inline-flex rounded-xl border border-gray-700/60 bg-gray-800/50 p-0.5 text-xs font-semibold tracking-wide"
    >
      {locales.map((locale) =>
        locale === current ? (
          <span key={locale} aria-current="page" className="rounded-lg bg-blue-600/25 px-3 py-1.5 text-blue-300">
            <abbr title={labels.names[locale]} className="no-underline">
              {locale.toUpperCase()}
            </abbr>
          </span>
        ) : (
          <Link
            key={locale}
            href={homePath(locale)}
            hrefLang={locale}
            lang={locale}
            aria-label={labels.names[locale]}
            className="rounded-lg px-3 py-1.5 text-gray-400 transition-colors duration-200 hover:text-white"
          >
            {locale.toUpperCase()}
          </Link>
        ),
      )}
    </nav>
  );
}

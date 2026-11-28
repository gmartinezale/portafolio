export const locales = ["es", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "es";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/**
 * URL pública de la home en cada idioma. El español vive en "/" gracias al
 * rewrite "/" → "/es" de next.config.mjs (y "/es" redirige a "/").
 */
export const homePath = (locale: Locale) => (locale === defaultLocale ? "/" : `/${locale}`);

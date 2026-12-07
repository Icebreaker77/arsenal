// Языки сайта. Украинский — основной, живёт в корне без префикса (/raporty/…).
// Русский (позже) — с префиксом /ru/ (/ru/raporty/…). Существующие URL при его добавлении не меняются.

export const LOCALES = ['uk', 'ru'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'uk';

export const HTML_LANG: Record<Locale, string> = { uk: 'uk', ru: 'ru' };
export const OG_LOCALE: Record<Locale, string> = { uk: 'uk_UA', ru: 'ru_UA' };

/** '/raporty/vlk/' + 'ru' → '/ru/raporty/vlk/'. */
export const localePath = (path: string, lang: Locale = DEFAULT_LOCALE) =>
  lang === DEFAULT_LOCALE ? path : `/${lang}${path}`;

/** Версии одной страницы на разных языках: { uk: '/raporty/vlk/', ru: '/ru/raporty/vlk/' }. */
export type Alternates = Partial<Record<Locale, string>>;

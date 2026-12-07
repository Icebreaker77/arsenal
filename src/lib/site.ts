// Общие константы сайта. Импортируется и из astro.config.mjs, и из страниц.

export const SITE = 'https://arsenal-7.com';
export const SITE_NAME = 'Арсенал 7';
export const OG_IMAGE = { src: '/og-default.png', width: 1200, height: 630, alt: 'Арсенал 7 — зразки рапортів ЗСУ' };

// `.env` подхватываем сами: astro.config выполняется раньше, чем Vite загрузит env.
try {
  process.loadEnvFile();
} catch {
  /* .env нет — ок */
}

// Боевой режим включается только переменной окружения PRODUCTION (любое значение, кроме 0/false/no).
// Без неё (локально, превью-деплои) сайт собирается целиком — все страницы видны, в ссылках и sitemap, —
// но закрыт от поисковиков: noindex на каждой странице, X-Robots-Tag и `Disallow: /` в robots.txt.
const raw = (process.env.PRODUCTION ?? '').trim().toLowerCase();
export const IS_PROD = raw !== '' && !['0', 'false', 'no', 'off'].includes(raw);

/** Страница видна в перелинковке/хабе/sitemap. Вне прода видно всё. */
export const isListed = (reviewed: boolean) => reviewed || !IS_PROD;

/** Нужен ли noindex на странице. */
export const isNoindex = (reviewed = true) => !IS_PROD || !reviewed;

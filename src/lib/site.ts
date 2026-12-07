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

/** Страница видна в перелинковке/хабе/sitemap. */
export const isListed = (reviewed: boolean) => reviewed;

/** Нужен ли noindex на странице. */
export const isNoindex = (reviewed = true) => !reviewed;

// Аналитика. Пустое значение → счётчик не выводится. В `astro dev` не подключается.
// CF_BEACON_TOKEN — Cloudflare Web Analytics (не нужен, если включено авто-внедрение в настройках Cloudflare).
// GA_ID — Google Analytics 4 (G-XXXXXXX), работает без cookie, см. src/components/Analytics.astro.
export const CF_BEACON_TOKEN = (process.env.CF_BEACON_TOKEN ?? '').trim();
export const GA_ID = (process.env.GA_ID ?? '').trim();

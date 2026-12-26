// Общие константы сайта. Импортируется и из astro.config.mjs, и из страниц.

export const SITE = 'https://arsenal-7.com';
export const SITE_NAME = 'Арсенал 7';
export const OG_IMAGE = { src: '/og-default.png', width: 1200, height: 630, alt: 'Арсенал 7 — зразки рапортів ЗСУ' };
export const REPORTS_OG_IMAGE = {
  src: '/og-raporty.png',
  width: 1200,
  height: 630,
  alt: 'Арсенал 7 — зразки рапортів для військовослужбовців ЗСУ',
};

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

// Аналитика. В `astro dev` не подключается. ID не секретные (видны в HTML), поэтому заданы в коде;
// переменная окружения при сборке (если задана) их переопределяет. Пустая строка → счётчик отключён.
// GTM_ID — Google Tag Manager; GA4_ID — прямое подключение Google Analytics 4.
// CF_BEACON_TOKEN — Cloudflare Web Analytics (не нужен, если включено авто-внедрение в Cloudflare).
export const GTM_ID = (process.env.GTM_ID ?? 'GTM-MC2V5LTQ').trim();
export const GA4_ID = (process.env.GA4_ID ?? 'G-GZ6CQ4JW09').trim();
export const CF_BEACON_TOKEN = (process.env.CF_BEACON_TOKEN ?? '').trim();

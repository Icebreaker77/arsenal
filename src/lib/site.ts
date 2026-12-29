export const SITE = 'https://arsenal-7.com';
export const SITE_NAME = 'Арсенал 7';
export const OG_IMAGE = { src: '/og-default.png', width: 1200, height: 630, alt: 'Арсенал 7 — зразки рапортів ЗСУ' };
export const REPORTS_OG_IMAGE = { src: '/og-raporty.png', width: 1200, height: 630, alt: 'Арсенал 7 — зразки рапортів для військовослужбовців ЗСУ' };
export const GTM_ID = (process.env.GTM_ID ?? 'GTM-MC2V5LTQ').trim();
export const GA4_ID = (process.env.GA4_ID ?? 'G-GZ6CQ4JW09').trim();
export const CF_BEACON_TOKEN = (process.env.CF_BEACON_TOKEN ?? '').trim();
export const isNoindex = (reviewed = true) => !reviewed;

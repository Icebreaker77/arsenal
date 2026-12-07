import type { APIRoute } from 'astro';
import { IS_PROD } from '../lib/site';

// Без PRODUCTION сайт целиком закрыт от роботов.
export const GET: APIRoute = ({ site }) => {
  const body = IS_PROD
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap-index.xml', site)}\n`
    : `User-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};

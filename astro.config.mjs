import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { IS_PROD, SITE } from './src/lib/site.ts';

const CONTENT_DIR = fileURLToPath(new URL('./src/content/raporty/', import.meta.url));


// Все .md коллекции → { url, reviewed }. reviewed по умолчанию true, false — только если явно указано.
function pages(dir = CONTENT_DIR, base = '') {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      out.push(...pages(full, `${base}${name}/`));
    } else if (name.endsWith('.md')) {
      const head = readFileSync(full, 'utf8').split('---')[1] ?? '';
      out.push({
        url: `${SITE}/raporty/${base}${name.replace(/\.md$/, '')}/`,
        reviewed: !/^reviewed:\s*false\s*$/m.test(head),
      });
    }
  }
  return out;
}

// В проде непроверенные страницы (noindex) не попадают в sitemap. Вне прода sitemap полный —
// сайт и так закрыт от индексации целиком.
const all = pages();
const excluded = new Set(IS_PROD ? all.filter((p) => !p.reviewed).map((p) => p.url) : []);
if (IS_PROD && all.every((p) => !p.reviewed)) excluded.add(`${SITE}/raporty/`);

// Вне прода — заголовок X-Robots-Tag на весь сайт (Cloudflare Pages читает dist/_headers).
const headers = () => ({
  name: 'arsenal-headers',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const rules = [
        '/*',
        '  X-Content-Type-Options: nosniff',
        '  Referrer-Policy: strict-origin-when-cross-origin',
        ...(IS_PROD ? [] : ['  X-Robots-Tag: noindex, nofollow']),
        '',
        '/_astro/*',
        '  Cache-Control: public, max-age=31536000, immutable',
        '',
        // Прод-деплой доступен и на *.pages.dev — это дубль основного домена, закрываем всегда.
        'https://:project.pages.dev/*',
        '  X-Robots-Tag: noindex, nofollow',
        '',
      ];
      writeFileSync(new URL('_headers', dir), rules.join('\n'));
    },
  },
});

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Украинский — в корне без префикса, русский (когда появится) — /ru/….
  i18n: {
    locales: ['uk', 'ru'],
    defaultLocale: 'uk',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [sitemap({ filter: (page) => !excluded.has(page) }), headers()],
});

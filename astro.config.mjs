import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE } from './src/lib/site.ts';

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

// Непроверенные страницы (noindex) не попадают в sitemap.
const all = pages();
const excluded = new Set(all.filter((p) => !p.reviewed).map((p) => p.url));
if (all.every((p) => !p.reviewed)) excluded.add(`${SITE}/raporty/`);

// Заголовки для Cloudflare (читает dist/_headers).
const headers = () => ({
  name: 'arsenal-headers',
  hooks: {
    'astro:build:done': ({ dir }) => {
      const rules = [
        '/*',
        '  X-Content-Type-Options: nosniff',
        '  Referrer-Policy: strict-origin-when-cross-origin',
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

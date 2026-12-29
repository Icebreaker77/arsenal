# Арсенал 7 — зразки рапортів

Next.js App Router, статичний експорт у `out/` для Cloudflare Pages. Основні URL лишаються в корені українською мовою, а адреси рапортів повторюють шляхи Markdown файлів:

Оформлення зроблено utility-класами Tailwind CSS. `src/app/globals.css` містить лише імпорт Tailwind і variants для теми; компонентні стилі розміщені в `className`.

```
src/content/raporty/zvilnennya.md                    → /raporty/zvilnennya/
src/content/raporty/zvilnennya/simeini-obstavyny.md  → /raporty/zvilnennya/simeini-obstavyny/
```

## Запуск і збірка

```bash
npm install
npm run dev
npm run build    # статичний сайт у out/
npm run preview  # локальний перегляд out/
```

## Як додати сторінку

Додайте Markdown файл у `src/content/raporty/`. Frontmatter містить `title` (H1), `seoTitle` (HTML title), `description`, `updated`, `template` і опційні поля `extraFields`, `documents`, `submit`, `mistakes`, `faq`, `sources`, `keywords`, `reviewed`. Шаблон рапорту підтримує `{{key}}`, `@left`, `@right`, `@center`, `@header` і `@footer`. Спільні поля й шапка визначені в `src/lib/fields.ts`.

Вміст Markdown серверно рендериться під час збірки в HTML. Нові шляхи потрапляють у `generateStaticParams` та sitemap автоматично.

## SEO та індексація

- Збережені URL з кінцевим `/`, canonical, title/description, OG/Twitter, `uk` locale та JSON-LD.
- Sitemap: `/sitemap.xml`; `robots.txt` дозволяє індексацію і посилається на нього.
- `reviewed: false` генерує сторінку з `noindex, nofollow`, виключає її з sitemap і внутрішніх посилань. У dev вона видима.
- `public/_headers` ставить базові захисні заголовки, довге кешування Next-статики та noindex для `*.pages.dev`.
- `public/_redirects` зберігає 301 перенаправлення зі старих `/ua/*` адрес і sitemap index на новий sitemap.
- JSON-LD: Organization і WebSite на всіх сторінках; CollectionPage/ItemList для хаба; WebPage, Article, BreadcrumbList і FAQPage для сторінок рапортів.

## Аналітика

`GTM_ID`, `GA4_ID` і `CF_BEACON_TOKEN` можна перевизначити змінними оточення під час збірки. GA4 використовує Consent Mode із початковою згодою `denied`. Генератор передає в dataLayer лише тип події і slug, не вміст полів.

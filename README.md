# arsenal-7.com — кластер «Рапорти»

Astro (статика). Контент — markdown в `src/content/raporty/`, URL повторяет путь файла:

```
src/content/raporty/zvilnennya.md                    → /raporty/zvilnennya/
src/content/raporty/zvilnennya/simeini-obstavyny.md  → /raporty/zvilnennya/simeini-obstavyny/
```

Один файл = одна страница = один поисковый запрос. Структура: хаб → pillar → подтипы.

## Запуск

```bash
npm install
npm run dev      # localhost:4321
npm run build    # dist/
```

## Как добавить страницу

Скопируйте любой файл из `src/content/raporty/` и поменяйте frontmatter:

- `title` — H1, точный запрос; `seoTitle` — для `<title>`; `description` — meta description и лид.
- `template` — текст рапорта. `{{key}}` подставляется из формы; строки `@left` / `@right` / `@center` задают выравнивание следующих строк.
- `extraFields` — поля формы сверх базовых (`src/lib/fields.ts`).
- `documents`, `submit`, `mistakes`, `faq`, `sources` — блоки страницы. FAQ автоматически уходит в разметку FAQPage.
- Тело markdown — пояснения под генератором.

Подтип кладётся в папку pillar-страницы (`zvilnennya/…`) — хлебные крошки, перелинковка и хаб подхватят его сами.

## Индексация

Сайт индексируется всегда: `index, follow`, `robots.txt` с `Allow: /` и Sitemap.
Исключения — страницы с `reviewed: false` и домен `*.pages.dev` (дубль прода, закрыт через `X-Robots-Tag` в `dist/_headers`).

## Флаг `reviewed` (юридическая вычитка)

- По умолчанию `true` — указывать не нужно.
- `reviewed: false`: `noindex, nofollow`, страницы нет в sitemap и на неё не ведут ссылки; в `npm run dev` сверху плашка «Чернетка».

## Шаблон рапорта

Строки `@header` и `@footer` разворачиваются в стандартную шапку (кому / від кого / РАПОРТ) и подвал (дата, підпис) — см. `src/lib/fields.ts`.

## Семантика

Один кластер запросов = одна страница. Вторичные запросы кластера записаны во frontmatter `keywords` (уходят в schema.org).

| URL | Основной запрос |
|---|---|
| `/` | бренд, общие запросы (запросы разделов здесь не таргетируем) |
| `/raporty/` | рапорт зразок, зразки рапортів, рапорт зразок написання зсу |
| `/zvilnennya/` | зразок рапорта на звільнення |
| `/zvilnennya/simeini-obstavyny/` | рапорт на звільнення за сімейними обставинами зразок |
| `/zvilnennya/stan-zdorovya/` | зразок рапорта на звільнення з зсу за станом здоров я |
| `/vidpustka/` | рапорт на відпустку зразок |
| `/vidpustka/simeini-obstavyny/` | рапорт на відпустку за сімейними обставинами зразок |
| `/likuvannya/` | рапорт на лікування зразок |
| `/vlk/` | рапорт на влк зразок |
| `/perevedennya/` | рапорт на перевод в іншу частину зразок зсу |
| `/ozdorovchi/` | рапорт на оздоровчі зразок |
| `/materialna-dopomoha/` | зразок рапорта на матеріальну допомогу |
| `/vyizd-za-mezhi-harnizonu/` | рапорт на виїзд за межі гарнізону зразок |

## Языки

- Украинский — основной, в корне без префикса: `/raporty/…`. Старые `/ua/*` → 301 на корень (`public/_redirects`).
- Русский (позже) — с префиксом `/ru/`: `/ru/raporty/…`. Хелперы — `src/lib/i18n.ts` (`localePath`).
- Чтобы связать переводы, передайте в `Base` `lang` и `alternates={{ uk: '/raporty/vlk/', ru: '/ru/raporty/vlk/' }}` —
  `hreflang` (+ `x-default` → uk) и `og:locale:alternate` выводятся автоматически, только когда версий больше одной.
- Русский перевод — отдельная страница под русскую семантику, не машинная копия украинской.

## Аналитика

`src/components/Analytics.astro`, подключается во всех сборках, кроме `astro dev`. ID заданы в `src/lib/site.ts`
(не секретные — видны в HTML):

- `GTM_ID` — Google Tag Manager (`GTM-MC2V5LTQ`).
- `GA4_ID` — Google Analytics 4 (`G-GZ6CQ4JW09`), подключается напрямую. Не добавляйте тот же поток повторно в GTM,
  иначе просмотры страниц могут учитываться дважды. Consent Mode по умолчанию `denied` — GA4 работает без cookie,
  баннер не нужен.
- Microsoft Clarity (`100ps4w4mw5`). Форма и предпросмотр рапорта помечены для маскировки в записях Clarity.
- `CF_BEACON_TOKEN` — Cloudflare Web Analytics (без cookie). Не нужен, если включено авто-внедрение.

Генератор пушит в `dataLayer` события `report_copy`, `report_print`, `report_download` с параметром `report` (slug).

Не отправлять значения полей формы в аналитику: пользователи вводят номер части и ФИО.

## OG / Schema

`src/layouts/Base.astro`: OG + Twitter Card, `og:image` = `public/og-default.png` (1200×630), на каждой странице `Organization` + `WebSite`.
Страницы рапортов — `WebPage`, `Article`, `BreadcrumbList`, `FAQPage`; хаб — `CollectionPage` + `ItemList`, `BreadcrumbList`, `FAQPage`.

## Что дальше

- Подключить Search Console / Bing Webmaster и отправить sitemap.

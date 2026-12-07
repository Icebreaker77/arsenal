import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const raporty = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/raporty' }),
  schema: z.object({
    // H1 — точный поисковый запрос («Рапорт на звільнення: зразок»)
    title: z.string(),
    // <title> и meta description; если нет — берутся из title/description
    seoTitle: z.string().optional(),
    description: z.string(),
    // Короткое название для ссылок в списках/перелинковке
    short: z.string().optional(),
    order: z.number().default(100),
    updated: z.coerce.date(),
    published: z.coerce.date().optional(),
    // Вторичные запросы кластера — уходят в schema.org keywords (на ранжирование почти не влияют,
    // служат памяткой, под какую семантику писалась страница).
    keywords: z.array(z.string()).default([]),

    // По умолчанию страница считается проверенной. false → в проде noindex, нет в sitemap
    // и перелинковке, в dev — плашка «Чернетка».
    reviewed: z.boolean().default(true),

    // Текст рапорта. Токены {{key}} подставляются из формы.
    // Служебные строки @left / @right / @center задают выравнивание следующих строк,
    // строка @header разворачивается в стандартную шапку (кому / від кого), см. src/lib/fields.ts.
    template: z.string(),
    extraFields: z
      .array(
        z.object({
          key: z.string(),
          label: z.string(),
          placeholder: z.string().optional(),
          hint: z.string().optional(),
          type: z.enum(['text', 'textarea']).default('text'),
        }),
      )
      .default([]),

    documents: z.array(z.string()).default([]),
    submit: z
      .object({
        to: z.string().optional(),
        notes: z.array(z.string()).default([]),
      })
      .optional(),
    mistakes: z.array(z.string()).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    sources: z.array(z.object({ title: z.string(), url: z.string().url() })).default([]),
  }),
});

export const collections = { raporty };

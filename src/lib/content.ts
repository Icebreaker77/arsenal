import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';

export type Report = {
  id: string; title: string; seoTitle?: string; description: string; short?: string; order: number;
  updated: Date; published?: Date; keywords: string[]; reviewed: boolean; template: string;
  extraFields: { key: string; label: string; placeholder?: string; hint?: string; type?: 'text'|'textarea' }[];
  documents: string[]; submit?: { to?: string; notes: string[] }; mistakes: string[];
  faq: { q: string; a: string }[]; sources: { title: string; url: string }[]; html: string;
};

const root = path.join(process.cwd(), 'src/content/raporty');
let cache: Report[] | undefined;
const date = (v: unknown) => v ? new Date(String(v)) : undefined;

export function getReports(): Report[] {
  if (cache) return cache;
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith('.md')) files.push(full);
    }
  };
  walk(root);
  cache = files.map((file) => {
    const raw = fs.readFileSync(file, 'utf8');
    const { data, content } = matter(raw);
    const id = path.relative(root, file).replace(/\\/g, '/').replace(/\.md$/, '');
    return {
      id, title: data.title, seoTitle: data.seoTitle, description: data.description, short: data.short,
      order: data.order ?? 100, updated: date(data.updated) ?? new Date(), published: date(data.published),
      keywords: data.keywords ?? [], reviewed: data.reviewed !== false, template: data.template ?? '',
      extraFields: data.extraFields ?? [], documents: data.documents ?? [], submit: data.submit,
      mistakes: data.mistakes ?? [], faq: data.faq ?? [], sources: data.sources ?? [],
      html: marked.parse(content) as string,
    };
  });
  return cache;
}

export const sortReports = (reports: Report[]) => [...reports].sort((a, b) => a.order - b.order);
export const reportPath = (id: string) => `/raporty/${id}/`;

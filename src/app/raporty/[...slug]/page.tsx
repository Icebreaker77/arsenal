import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getReports, reportPath, sortReports } from '@/lib/content';
import { SITE, REPORTS_OG_IMAGE } from '@/lib/site';
import { baseFields, expandTemplate } from '@/lib/fields';
import { ReportGenerator } from '@/components/ReportGenerator';
import { ReportActions } from '@/components/ReportActions';
import { cardLinkClass, cardListClass, crumbsClass, faqClass, h1Class, h2Class, leadClass, metaClass } from '@/lib/styles';

export const dynamicParams = false;
export function generateStaticParams() { return getReports().map((r) => ({ slug: r.id.split('/') })); }
const find = (slug: string[]) => getReports().find((r) => r.id === slug.join('/'));
export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const { slug } = await params; const report = find(slug); if (!report) return {};
  const title = report.seoTitle ?? report.title; const canonical = reportPath(report.id);
  return { title, description: report.description, alternates: { canonical }, robots: report.reviewed ? { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } } : { index: false, follow: false }, openGraph: { type: 'article', locale: 'uk_UA', siteName: 'Арсенал 7', title, description: report.description, url: canonical, images: [{ url: REPORTS_OG_IMAGE.src, width: 1200, height: 630, alt: REPORTS_OG_IMAGE.alt }], modifiedTime: report.updated.toISOString(), section: 'Рапорти' }, twitter: { card: 'summary_large_image', title, description: report.description, images: [REPORTS_OG_IMAGE.src] } };
}
export default async function ReportPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params; const d = find(slug); if (!d) notFound();
  const all = getReports(); const visible = (r: (typeof all)[number]) => r.reviewed || process.env.NODE_ENV === 'development';
  const parentId = d.id.includes('/') ? d.id.split('/')[0] : null; const parent = parentId ? all.find((r) => r.id === parentId) : undefined;
  const children = sortReports(all.filter((r) => r.id.startsWith(`${d.id}/`) && visible(r)));
  const siblings = parentId ? sortReports(all.filter((r) => r.id.startsWith(`${parentId}/`) && r.id !== d.id && visible(r))) : [];
  const related = [...(parent && visible(parent) ? [parent] : []), ...children, ...siblings];
  const topId = parentId ?? d.id; const otherPillars = sortReports(all.filter((r) => !r.id.includes('/') && r.id !== topId && visible(r)));
  const path = reportPath(d.id), title = d.seoTitle ?? d.title, dateIso = d.updated.toISOString().slice(0, 10);
  const crumbs = [{ name: 'Головна', href: '/' }, { name: 'Рапорти', href: '/raporty/' }, ...(parent ? [{ name: parent.short ?? parent.title, href: reportPath(parent.id) }] : []), { name: d.short ?? d.title, href: path }];
  const org = { '@id': `${SITE}/#organization` };
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': SITE + path, url: SITE + path, name: title, description: d.description, inLanguage: 'uk', isPartOf: { '@id': SITE + '/#website' }, breadcrumb: { '@id': SITE + path + '#breadcrumbs' }, primaryImageOfPage: SITE + REPORTS_OG_IMAGE.src, dateModified: dateIso },
    { '@context': 'https://schema.org', '@type': 'Article', '@id': SITE + path + '#article', headline: d.title, description: d.description, inLanguage: 'uk', image: SITE + REPORTS_OG_IMAGE.src, ...(d.published ? { datePublished: d.published.toISOString().slice(0, 10) } : {}), dateModified: dateIso, mainEntityOfPage: { '@id': SITE + path }, author: org, publisher: org, articleSection: 'Рапорти', ...(d.keywords.length ? { keywords: d.keywords.join(', ') } : {}) },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': SITE + path + '#breadcrumbs', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: SITE + c.href })) },
    ...(d.faq.length ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: d.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : []),
  ];
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} /><nav className={crumbsClass} aria-label="Навігація">{crumbs.map((c, i) => <span key={c.href}>{i > 0 && <span aria-hidden="true">›</span>}{i < crumbs.length - 1 ? <a href={c.href}>{c.name}</a> : c.name}</span>)}</nav><article><h1 className={h1Class}>{d.title}</h1><p className={leadClass}>{d.description}</p><p className={metaClass}>Оновлено: <time dateTime={dateIso}>{d.updated.toLocaleDateString('uk-UA', { day: '2-digit', month: '2-digit', year: 'numeric' })}</time></p>
    <ReportActions />
    {!d.reviewed && process.env.NODE_ENV === 'development' && <div className="my-3 rounded-[10px] border border-[#f0b86a] bg-[#fff4e5] px-3.5 py-2.5 text-[.95rem] dark:border-[#7a5a2a] dark:bg-[#2b2418]"><strong>Чернетка.</strong> Сторінка не пройшла юридичну вичитку: на ній стоїть noindex, і її немає в sitemap. Після перевірки змініть <code>reviewed</code> на <code>true</code> у frontmatter.</div>}
    <ReportGenerator template={expandTemplate(d.template)} fields={[...baseFields, ...d.extraFields]} slug={d.id} />
    <div className="prose prose-neutral max-w-[760px] dark:prose-invert" dangerouslySetInnerHTML={{ __html: d.html }} />
    {d.documents.length > 0 && <section><h2 className={h2Class}>Які документи додати до рапорту</h2><ul className="list-disc pl-5">{d.documents.map((x) => <li key={x}>{x}</li>)}</ul></section>}
    {d.submit && <section><h2 className={h2Class}>Кому і як подається</h2>{d.submit.to && <p>{d.submit.to}</p>}{d.submit.notes.length > 0 && <ul className="list-disc pl-5">{d.submit.notes.map((x) => <li key={x}>{x}</li>)}</ul>}</section>}
    {d.mistakes.length > 0 && <section><h2 className={h2Class}>Типові помилки</h2><ul className="list-disc pl-5">{d.mistakes.map((x) => <li key={x}>{x}</li>)}</ul></section>}
    {d.faq.length > 0 && <section><h2 className={h2Class}>Часті запитання</h2>{d.faq.map((f) => <details className={faqClass} key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</section>}
    {related.length > 0 && <section><h2 className={h2Class}>Схожі рапорти</h2><ul className={cardListClass}>{related.map((r) => <li key={r.id}><a className={cardLinkClass} href={reportPath(r.id)}>{r.short ?? r.title}</a></li>)}</ul></section>}
    {otherPillars.length > 0 && <section><h2 className={h2Class}>Інші зразки рапортів</h2><ul className={cardListClass}>{otherPillars.map((r) => <li key={r.id}><a className={cardLinkClass} href={reportPath(r.id)}>{r.title}</a></li>)}</ul></section>}
    {d.sources.length > 0 && <section><h2 className={h2Class}>Нормативна база</h2><ul className="list-disc pl-5">{d.sources.map((s) => <li key={s.url}><a className="text-[#3f5d3a] dark:text-[#8fb487]" href={s.url} target="_blank" rel="noopener nofollow">{s.title}</a></li>)}</ul></section>}
  </article></>;
}

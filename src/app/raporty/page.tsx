import type { Metadata } from 'next';
import { getReports, reportPath, sortReports } from '@/lib/content';
import { SITE } from '@/lib/site';
import { baseFields, expandTemplate } from '@/lib/fields';
import { ReportGenerator } from '@/components/ReportGenerator';
import { cardLinkClass, cardListClass, crumbsClass, faqClass, h1Class, h2Class, leadClass } from '@/lib/styles';

const all = getReports();
const visible = all.filter((r) => r.reviewed || process.env.NODE_ENV === 'development');
const pillars = sortReports(visible.filter((r) => !r.id.includes('/')));
const title = 'Рапорт: зразок написання — зразки рапортів ЗСУ онлайн';
const description = 'Зразки рапортів військовослужбовця ЗСУ: як правильно написати рапорт за правилами української ділової мови. Рапорт на звільнення, відпустку, лікування, ВЛК, переведення — заповніть онлайн.';
export const metadata: Metadata = { title, description, alternates: { canonical: '/raporty/' }, robots: visible.length ? { index: true, follow: true } : { index: false, follow: false }, openGraph: { type: 'website', title, description, url: '/raporty/', images: ['/og-default.png'] } };

const faq = [
  { q: 'Що таке рапорт?', a: 'Рапорт — це службовий документ, яким військовослужбовець письмово звертається до командира з проханням, пропозицією або доповіддю. Рапорт подається по команді — через безпосереднього командира.' },
  { q: 'Як правильно написати рапорт?', a: 'У правому верхньому куті вкажіть, кому адресовано рапорт (посада, звання, прізвище командира — у давальному відмінку) і від кого (ваша посада, звання, ПІБ — у родовому відмінку). Далі посередині — слово «РАПОРТ», потім текст прохання зі словами «Прошу Вас…», підстава, перелік додатків, дата і підпис.' },
  { q: 'Рапорт пишеться від руки чи друкується?', a: 'Допускаються обидва варіанти, якщо в документі є всі реквізити та особистий підпис. Деякі частини мають власні вимоги до оформлення — уточніть у штабі.' },
  { q: 'Як правильно: «рапорт» чи «рапорта», «зразок рапорту» чи «зразок рапорта»?', a: 'За нормами української мови іменник «рапорт» у родовому відмінку має закінчення -у: «зразок рапорту», «текст рапорту». Форма «рапорта» — помилкова.' },
];
export default function ReportsIndex() {
  const jsonLd = [
    { '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': `${SITE}/raporty/`, url: `${SITE}/raporty/`, name: title, description, inLanguage: 'uk', isPartOf: { '@id': `${SITE}/#website` }, breadcrumb: { '@id': `${SITE}/raporty/#breadcrumbs` }, mainEntity: { '@type': 'ItemList', itemListElement: pillars.map((r, i) => ({ '@type': 'ListItem', position: i + 1, name: r.title, url: `${SITE}${reportPath(r.id)}` })) } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', '@id': `${SITE}/raporty/#breadcrumbs`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Головна', item: `${SITE}/` }, { '@type': 'ListItem', position: 2, name: 'Рапорти', item: `${SITE}/raporty/` }] },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} /><nav className={`${crumbsClass} [&_span[aria-hidden]]:mx-1.5`} aria-label="Навігація"><a href="/">Головна</a><span aria-hidden="true">›</span><span>Рапорти</span></nav><h1 className={h1Class}>Зразки рапортів ЗСУ: як написати рапорт</h1><p className={leadClass}>Оберіть потрібний рапорт, заповніть кілька полів — і отримаєте готовий текст, який можна скопіювати, роздрукувати або завантажити. Для кожного зразка вказано, які документи додати і кому подавати.</p>
    {pillars.map((p) => <section key={p.id}><h2 className={h2Class}><a className="text-[#3f5d3a] dark:text-[#8fb487]" href={reportPath(p.id)}>{p.title}</a></h2><ul className={cardListClass}><li><a className={cardLinkClass} href={reportPath(p.id)}>{p.short ?? p.title}</a></li>{sortReports(visible.filter((k) => k.id.startsWith(`${p.id}/`))).map((k) => <li key={k.id}><a className={cardLinkClass} href={reportPath(k.id)}>{k.short ?? k.title}</a></li>)}</ul></section>)}
    <div className="prose prose-neutral max-w-[760px] dark:prose-invert"><h2>Як написати рапорт: зразок написання</h2><p>Рапорт — службовий документ, яким військовослужбовець звертається до командира. Єдиного обов’язкового бланка для більшості рапортів немає, але за правилами української ділової мови документ має містити такі реквізити:</p><ol><li><strong>Адресат</strong> (праворуч угорі): посада, звання, прізвище та ініціали командира — у давальному відмінку.</li><li><strong>Адресант</strong>: ваша посада, звання, прізвище, ім’я та по батькові — у родовому відмінку.</li><li><strong>Назва документа</strong> посередині: «РАПОРТ».</li><li><strong>Текст</strong>: прохання починається словами «Прошу Вас…», далі — суть і підстава.</li><li><strong>Додатки</strong>: перелік документів із кількістю аркушів.</li><li><strong>Дата і особистий підпис</strong>.</li></ol><p>Нижче — універсальний приклад рапорту військовослужбовця. Заповніть поля й скопіюйте текст.</p></div>
    <ReportGenerator template={expandTemplate('@header\n\nПрошу Вас {{request}}.\n\nДодатки: {{attachments}}.\n\n@footer')} fields={[...baseFields,{ key:'request',label:'Суть прохання',type:'textarea',placeholder:'надати мені … у зв’язку з …'},{key:'attachments',label:'Додатки (перелік документів)',type:'textarea',placeholder:'1. Копія … на __ арк.'}]} slug="universal" />
    <section><h2 className={h2Class}>Часті запитання</h2>{faq.map((f) => <details className={faqClass} key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</section>
  </>;
}

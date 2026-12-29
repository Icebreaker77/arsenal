import type { Metadata } from 'next';
import './globals.css';
import { SITE, SITE_NAME, OG_IMAGE } from '@/lib/site';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Analytics } from '@/components/Analytics';

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: SITE_NAME, template: '%s' },
  description: 'Практичні матеріали для військовослужбовців ЗСУ: зразки документів, інструкції та довідкова інформація.',
  icons: { icon: '/favicon.png' },
  alternates: { types: { 'application/ai-catalog+json': '/.well-known/ard.json' } },
  openGraph: { siteName: SITE_NAME, type: 'website', locale: 'uk_UA', images: [{ url: OG_IMAGE.src, width: OG_IMAGE.width, height: OG_IMAGE.height, alt: OG_IMAGE.alt }] },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const baseLd = [
    { '@context': 'https://schema.org', '@type': 'Organization', '@id': `${SITE}/#organization`, name: SITE_NAME, url: `${SITE}/`, logo: `${SITE}/favicon.svg` },
    { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${SITE}/#website`, name: SITE_NAME, url: `${SITE}/`, inLanguage: 'uk', publisher: { '@id': `${SITE}/#organization` } },
  ];
  return <html lang="uk" className="min-h-full scheme-light dark:scheme-dark"><head><link rel="sitemap" href="/sitemap.xml" /><link rel="ard ai-catalog" href="/.well-known/ard.json" type="application/ai-catalog+json" /><script dangerouslySetInnerHTML={{ __html: `try{const s=localStorage.getItem('arsenal-theme');document.documentElement.dataset.theme=s==='dark'||s==='light'?s:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch{document.documentElement.dataset.theme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}` }} /></head><body className="m-0 bg-[#fafaf7] font-sans text-[17px] leading-[1.6] text-[#1b1f1a] dark:bg-[#141713] dark:text-[#e8ece4]">
    <Analytics />
    {baseLd.map((o, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(o).replace(/</g, '\\u003c') }} />)}
    <header className="sticky top-0 z-10 border-b border-[#dfe3da] bg-white dark:border-[#2e342c] dark:bg-[#1c201b] print:hidden"><div className="mx-auto flex min-h-14 w-full max-w-[1080px] items-center justify-between gap-4 px-4"><a className="font-extrabold tracking-[.02em] text-[#1b1f1a] no-underline dark:text-[#e8ece4]" href="/">Арсенал 7</a><div className="flex items-center gap-2.5 min-[421px]:gap-[18px]"><nav aria-label="Основне меню"><a className="font-semibold text-[#3f5d3a] no-underline dark:text-[#8fb487]" href="/raporty/">Рапорти</a></nav><ThemeToggle /></div></div></header>
    <main className="mx-auto w-full max-w-[1080px] px-4 pb-12 pt-5 print:hidden">{children}</main>
    <footer className="border-t border-[#dfe3da] py-[18px] pb-8 text-[.85rem] text-[#5d655b] dark:border-[#2e342c] dark:text-[#a0a89d] print:hidden"><div className="mx-auto w-full max-w-[1080px] px-4"><p>Матеріали сайту мають інформаційний характер і не є індивідуальною юридичною консультацією. Законодавство змінюється — перед подачею документів перевіряйте актуальну редакцію норм і вимоги вашої військової частини.</p></div></footer>
  </body></html>;
}

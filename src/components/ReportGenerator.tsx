'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { Field } from '@/lib/fields';

const BLANK = '__________';
export function ReportGenerator({ template, fields, slug }: { template: string; fields: Field[]; slug: string }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [open, setOpen] = useState(false);
  const paper = useRef<HTMLDivElement>(null);
  const rows = useMemo(() => {
    let align: 'left'|'right'|'center' = 'left';
    return template.replace(/\n+$/, '').split('\n').flatMap((line) => {
      const marker = line.trim().match(/^@(left|right|center)$/) as RegExpMatchArray | null;
      if (marker) { align = marker[1] as typeof align; return []; }
      return [{ line, align }];
    });
  }, [template]);
  useEffect(() => { setValues((v) => ({ ...v, date: v.date || new Date().toLocaleDateString('uk-UA') })); }, []);
  useEffect(() => {
    const openGenerator = () => setOpen(true);
    document.addEventListener('open-report-generator', openGenerator);
    return () => document.removeEventListener('open-report-generator', openGenerator);
  }, []);
  const plain = () => paper.current?.innerText.replace(/ /g, ' ').trim() ?? '';
  const track = (action: string) => (window as Window & { dataLayer?: Record<string, unknown>[] }).dataLayer?.push({ event: `report_${action}`, report: slug });
  const print = () => {
    const box = document.getElementById('print-root') ?? document.body.appendChild(Object.assign(document.createElement('div'), { id: 'print-root', hidden: true, className: 'hidden print:block' }));
    box.innerHTML = paper.current?.outerHTML.replace(' id="paper"', '') ?? '';
    box.hidden = false; track('print'); window.print();
    window.addEventListener('afterprint', () => { box.hidden = true; }, { once: true });
  };
  const download = () => {
    const html = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><style>body{font-family:"Times New Roman",serif;font-size:14pt;line-height:1.3}.row{white-space:pre-wrap;margin:0}.right{margin-left:50%}.center{text-align:center;font-weight:bold}</style></head><body>' + (paper.current?.innerHTML ?? '') + '</body></html>';
    const blob = new Blob(['﻿', html], { type: 'application/msword' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `raport-${slug.replaceAll('/', '-')}.doc`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); track('download');
  };
  const alignClass = { left: 'text-left', right: 'ml-[48%]', center: 'text-center font-bold tracking-[.08em]' };
  const buttonBase = 'cursor-pointer rounded-lg border border-[#3f5d3a] bg-[#3f5d3a] px-3.5 py-2.5 font-semibold text-white dark:border-[#8fb487] dark:bg-[#8fb487] dark:text-[#11140f]';
  return <section className={open ? 'block' : 'max-[640px]:hidden'} id="generator" aria-labelledby="gen-title" data-slug={slug}>
    <h2 id="gen-title" className="mb-2 mt-7 text-[1.35rem] leading-[1.3]">Зразок рапорту: заповніть дані — текст сформується автоматично</h2><p className="text-[.9rem] text-[#5d655b] dark:text-[#a0a89d]">Дані обробляються лише у вашому браузері й нікуди не надсилаються.</p>
    <div className="grid gap-5 min-[900px]:grid-cols-[340px_1fr] min-[900px]:items-start"><form className="grid gap-3" autoComplete="off" onSubmit={(e) => e.preventDefault()}>{fields.map((f) => <label className="grid gap-1 text-[.92rem] font-semibold" key={f.key}><span>{f.label}</span>{f.type === 'textarea' ? <textarea className="w-full rounded-lg border border-[#dfe3da] bg-white px-2.5 py-[9px] text-base font-normal text-[#1b1f1a] dark:border-[#2e342c] dark:bg-[#1c201b] dark:text-[#e8ece4]" data-key={f.key} rows={3} placeholder={f.placeholder} value={values[f.key] ?? ''} onChange={(e) => setValues({ ...values, [f.key]: e.target.value })} /> : <input className="w-full rounded-lg border border-[#dfe3da] bg-white px-2.5 py-[9px] text-base font-normal text-[#1b1f1a] dark:border-[#2e342c] dark:bg-[#1c201b] dark:text-[#e8ece4]" data-key={f.key} placeholder={f.placeholder} value={values[f.key] ?? ''} onChange={(e) => setValues({ ...values, [f.key]: e.target.value })} />}{f.hint && <small className="font-normal text-[#5d655b] dark:text-[#a0a89d]">{f.hint}</small>}</label>)}</form>
      <div className="min-[900px]:sticky min-[900px]:top-3"><div className="min-h-80 rounded-md border border-[#dfe3da] bg-white px-6 py-7 font-serif text-base leading-[1.45] text-[#111] shadow-sm dark:border-[#2e342c] print:border-0 print:px-0 print:py-0 print:text-[14pt] print:shadow-none" id="paper" aria-live="polite" data-nosnippet ref={paper}>{rows.map((r, i) => <div className={`row ${r.align} min-h-[1.45em] whitespace-pre-wrap ${alignClass[r.align]}`} key={i}>{r.line.split(/(\{\{\w+\}\})/g).map((part, j) => { const key = part.match(/^\{\{(\w+)\}\}$/)?.[1]; return key ? <span className={values[key]?.trim() ? '' : 'ph rounded-[2px] bg-[#fff3b0] print:bg-transparent'} data-fill={key} key={j}>{values[key]?.trim() || BLANK}</span> : part; }) || <br />}</div>)}</div><div className="mt-3 flex flex-wrap gap-2"><button className={buttonBase} type="button" onClick={async () => { try { await navigator.clipboard.writeText(plain()); } catch { const ta = document.createElement('textarea'); ta.value = plain(); document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); } track('copy'); }}>Копіювати текст</button><button className={`${buttonBase} bg-transparent text-[#3f5d3a] dark:bg-transparent dark:text-[#8fb487]`} id="btn-print" type="button" onClick={print}>Друк / PDF</button><button className={`${buttonBase} bg-transparent text-[#3f5d3a] dark:bg-transparent dark:text-[#8fb487]`} id="btn-doc" type="button" onClick={download}>Завантажити .doc</button></div></div>
    </div>
  </section>;
}

'use client';
import { useEffect, useState } from 'react';
export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    let mode = 'light';
    try { const saved = localStorage.getItem('arsenal-theme'); mode = saved === 'dark' || saved === 'light' ? saved : (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); } catch { mode = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }
    document.documentElement.dataset.theme = mode; setDark(mode === 'dark');
  }, []);
  const toggle = () => { const next = dark ? 'light' : 'dark'; document.documentElement.dataset.theme = next; try { localStorage.setItem('arsenal-theme', next); } catch {} setDark(!dark); };
  return <button className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-[#dfe3da] bg-white p-2 text-[#1b1f1a] hover:border-[#3f5d3a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3f5d3a] dark:border-[#2e342c] dark:bg-[#1c201b] dark:text-[#e8ece4] dark:hover:border-[#8fb487] dark:focus-visible:outline-[#8fb487] max-[420px]:p-[7px]" type="button" aria-label={dark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему'} title={dark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему'} onClick={toggle}><svg className="h-[17px] w-[17px] fill-none stroke-current stroke-[2.2] stroke-linecap-round stroke-linejoin-round" viewBox="0 0 24 24" aria-hidden="true">{dark ? <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z" /> : <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>}</svg></button>;
}

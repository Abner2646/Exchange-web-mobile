'use client';

// Language dropdown with little flags for the /launch landing. Controlled (value/onChange) so it
// only drives the landing copy, independent of the app's global 2-locale i18n.
import { useEffect, useRef, useState } from 'react';
import { LANGS, type LangCode } from './launchContent';
import styles from './launch.module.css';

function starPts(cx: number, cy: number, r: number) {
  const p: string[] = [];
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 ? r * 0.4 : r;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    p.push(`${(cx + rr * Math.cos(a)).toFixed(2)},${(cy + rr * Math.sin(a)).toFixed(2)}`);
  }
  return p.join(' ');
}

const FLAGS: Record<string, React.ReactNode> = {
  en: (<><rect width="24" height="16" fill="#B22234" /><rect y="1.23" width="24" height="1.23" fill="#fff" /><rect y="3.69" width="24" height="1.23" fill="#fff" /><rect y="6.15" width="24" height="1.23" fill="#fff" /><rect y="8.62" width="24" height="1.23" fill="#fff" /><rect y="11.08" width="24" height="1.23" fill="#fff" /><rect y="13.54" width="24" height="1.23" fill="#fff" /><rect width="10" height="8.62" fill="#3C3B6E" /></>),
  es: (<><rect width="24" height="16" fill="#AA151B" /><rect y="4" width="24" height="8" fill="#F1BF00" /></>),
  pt: (<><rect width="24" height="16" fill="#009739" /><polygon points="12,2 22,8 12,14 2,8" fill="#FEDD00" /><circle cx="12" cy="8" r="3" fill="#012169" /></>),
  zh: (<><rect width="24" height="16" fill="#DE2910" /><polygon points={starPts(5, 5, 3)} fill="#FFDE00" /><polygon points={starPts(10, 2.5, 1)} fill="#FFDE00" /><polygon points={starPts(11.8, 5, 1)} fill="#FFDE00" /><polygon points={starPts(11.8, 8, 1)} fill="#FFDE00" /><polygon points={starPts(10, 10.5, 1)} fill="#FFDE00" /></>),
  ru: (<><rect width="24" height="16" fill="#fff" /><rect y="5.33" width="24" height="5.33" fill="#0039A6" /><rect y="10.66" width="24" height="5.34" fill="#D52B1E" /></>),
  tr: (<><rect width="24" height="16" fill="#E30A17" /><circle cx="9" cy="8" r="4" fill="#fff" /><circle cx="10.2" cy="8" r="3.2" fill="#E30A17" /><polygon points={starPts(14, 8, 1.9)} fill="#fff" /></>),
  ko: (<><rect width="24" height="16" fill="#fff" /><path d="M12 4.5 A3.5 3.5 0 0 1 12 11.5 A1.75 1.75 0 0 1 12 8 A1.75 1.75 0 0 0 12 4.5 Z" fill="#CD2E3A" /><path d="M12 11.5 A3.5 3.5 0 0 1 12 4.5 A1.75 1.75 0 0 1 12 8 A1.75 1.75 0 0 0 12 11.5 Z" fill="#0047A0" /></>),
  vi: (<><rect width="24" height="16" fill="#DA251D" /><polygon points={starPts(12, 8, 4)} fill="#FFFF00" /></>),
  id: (<><rect width="24" height="8" fill="#CE1126" /><rect y="8" width="24" height="8" fill="#fff" /></>),
  fr: (<><rect width="8" height="16" fill="#0055A4" /><rect x="8" width="8" height="16" fill="#fff" /><rect x="16" width="8" height="16" fill="#EF4135" /></>),
};

function Flag({ code }: { code: string }) {
  return <svg className={styles.flag} viewBox="0 0 24 16" aria-hidden>{FLAGS[code]}</svg>;
}

export function LangSwitcher({ value, onChange }: { value: LangCode; onChange: (code: LangCode) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const active = LANGS.find((l) => l.code === value) ?? LANGS[0];

  useEffect(() => {
    const onDoc = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  return (
    <div className={styles.langWrap} ref={ref}>
      <button type="button" className={styles.langBtn} onClick={() => setOpen((o) => !o)} aria-haspopup="listbox" aria-expanded={open}>
        <Flag code={active.code} />
        <span>{active.label}</span>
        <svg className={styles.langChev} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M6 9l6 6 6-6" /></svg>
      </button>
      {open && (
        <ul className={styles.langMenu} role="listbox">
          {LANGS.map((l) => (
            <li key={l.code}>
              <button type="button" className={`${styles.langItem} ${l.code === value ? styles.langItemActive : ''}`} role="option" aria-selected={l.code === value} onClick={() => { onChange(l.code); setOpen(false); }}>
                <Flag code={l.code} />
                <span>{l.label}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

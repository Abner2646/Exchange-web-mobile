'use client';

// "Everything included" as a horizontal carousel of vertical cards. Each card's media slot is a
// hand-authored SVG mock-UI (dark theme + green accents) that reads like a product screenshot,
// so the section is visual without needing real (login-gated) captures. Swap for real screenshots
// later by dropping images in /public/images and rendering them here.
import { useRef } from 'react';
import styles from './launch.module.css';

const BG = '#121722';
const PANEL = '#1b2230';
const LINE = '#333c4b';
const GREEN = '#4fd98a';
const RED = '#f0616a';
const TXT = '#5b6678';

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 320 200" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden style={{ display: 'block' }}>
      <rect width="320" height="200" fill={BG} />
      {children}
    </svg>
  );
}

const ART: Record<string, React.ReactNode> = {
  // Branded exchange window: top bar + candles + side list
  exchange: (
    <Frame>
      <rect x="0" y="0" width="320" height="30" fill={PANEL} />
      <circle cx="18" cy="15" r="6" fill={GREEN} />
      <rect x="32" y="12" width="34" height="6" rx="3" fill={LINE} />
      <rect x="72" y="12" width="22" height="6" rx="3" fill={LINE} />
      <rect x="250" y="9" width="54" height="12" rx="6" fill={GREEN} opacity="0.9" />
      <g strokeLinecap="round">
        <line x1="40" y1="70" x2="40" y2="150" stroke={GREEN} /><rect x="36" y="92" width="8" height="40" fill={GREEN} />
        <line x1="66" y1="62" x2="66" y2="138" stroke={RED} /><rect x="62" y="78" width="8" height="34" fill={RED} />
        <line x1="92" y1="78" x2="92" y2="165" stroke={GREEN} /><rect x="88" y="98" width="8" height="46" fill={GREEN} />
        <line x1="118" y1="56" x2="118" y2="120" stroke={GREEN} /><rect x="114" y="66" width="8" height="30" fill={GREEN} />
        <line x1="144" y1="70" x2="144" y2="150" stroke={RED} /><rect x="140" y="104" width="8" height="30" fill={RED} />
        <line x1="170" y1="52" x2="170" y2="118" stroke={GREEN} /><rect x="166" y="60" width="8" height="40" fill={GREEN} />
      </g>
      <rect x="206" y="44" width="106" height="146" rx="6" fill={PANEL} />
      <rect x="218" y="58" width="58" height="6" rx="3" fill={LINE} /><rect x="286" y="58" width="16" height="6" rx="3" fill={GREEN} />
      <rect x="218" y="78" width="70" height="6" rx="3" fill={LINE} /><rect x="286" y="78" width="16" height="6" rx="3" fill={RED} />
      <rect x="218" y="98" width="50" height="6" rx="3" fill={LINE} /><rect x="286" y="98" width="16" height="6" rx="3" fill={GREEN} />
      <rect x="218" y="118" width="64" height="6" rx="3" fill={LINE} /><rect x="286" y="118" width="16" height="6" rx="3" fill={GREEN} />
    </Frame>
  ),
  // Liquidity depth chart
  droplet: (
    <Frame>
      <rect x="20" y="18" width="80" height="7" rx="3" fill={LINE} />
      <line x1="20" y1="170" x2="300" y2="170" stroke={LINE} />
      <line x1="160" y1="40" x2="160" y2="170" stroke={LINE} strokeDasharray="3 4" />
      <path d="M20 170 L20 150 L70 132 L110 100 L150 66 L160 60 L160 170 Z" fill={GREEN} opacity="0.22" />
      <path d="M20 150 L70 132 L110 100 L150 66 L160 60" fill="none" stroke={GREEN} strokeWidth="2.5" />
      <path d="M160 60 L160 170 L300 170 L300 150 L250 130 L210 104 L170 74 L160 70 Z" fill={RED} opacity="0.2" />
      <path d="M160 70 L170 74 L210 104 L250 130 L300 150" fill="none" stroke={RED} strokeWidth="2.5" />
      <circle cx="160" cy="63" r="4" fill={GREEN} />
    </Frame>
  ),
  // Phone with a mini app screen
  phone: (
    <Frame>
      <rect x="118" y="18" width="84" height="164" rx="14" fill={PANEL} stroke={LINE} strokeWidth="1.5" />
      <rect x="150" y="24" width="20" height="4" rx="2" fill={LINE} />
      <rect x="126" y="36" width="68" height="128" rx="7" fill={BG} />
      <rect x="134" y="46" width="30" height="6" rx="3" fill={LINE} />
      <polyline points="134,96 146,84 156,90 168,70 180,78 188,64" fill="none" stroke={GREEN} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="134" y="118" width="52" height="16" rx="8" fill={GREEN} />
      <rect x="134" y="140" width="52" height="16" rx="8" fill="none" stroke={LINE} />
    </Frame>
  ),
  // Trading candles with axis
  chart: (
    <Frame>
      <line x1="28" y1="24" x2="28" y2="172" stroke={LINE} /><line x1="28" y1="172" x2="300" y2="172" stroke={LINE} />
      <g>
        <line x1="56" y1="70" x2="56" y2="150" stroke={GREEN} /><rect x="51" y="96" width="10" height="42" fill={GREEN} />
        <line x1="92" y1="60" x2="92" y2="132" stroke={RED} /><rect x="87" y="74" width="10" height="38" fill={RED} />
        <line x1="128" y1="80" x2="128" y2="158" stroke={GREEN} /><rect x="123" y="100" width="10" height="44" fill={GREEN} />
        <line x1="164" y1="50" x2="164" y2="120" stroke={GREEN} /><rect x="159" y="60" width="10" height="34" fill={GREEN} />
        <line x1="200" y1="66" x2="200" y2="146" stroke={RED} /><rect x="195" y="98" width="10" height="34" fill={RED} />
        <line x1="236" y1="44" x2="236" y2="112" stroke={GREEN} /><rect x="231" y="52" width="10" height="40" fill={GREEN} />
        <line x1="272" y1="40" x2="272" y2="100" stroke={GREEN} /><rect x="267" y="48" width="10" height="36" fill={GREEN} />
      </g>
      <polyline points="56,110 92,90 128,120 164,76 200,112 236,70 272,64" fill="none" stroke={GREEN} strokeWidth="1.5" opacity="0.5" strokeDasharray="4 4" />
    </Frame>
  ),
  // Swap card: from / to + button
  swap: (
    <Frame>
      <rect x="66" y="30" width="188" height="140" rx="12" fill={PANEL} />
      <rect x="82" y="48" width="156" height="34" rx="8" fill={BG} />
      <circle cx="100" cy="65" r="11" fill={GREEN} />
      <rect x="120" y="60" width="60" height="7" rx="3" fill={LINE} /><rect x="198" y="60" width="28" height="7" rx="3" fill={LINE} />
      <circle cx="160" cy="96" r="14" fill={BG} stroke={GREEN} strokeWidth="1.5" />
      <path d="M156 92 l0 8 M156 100 l-3 -3 M164 100 l0 -8 M164 92 l3 3" stroke={GREEN} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="82" y="110" width="156" height="34" rx="8" fill={BG} />
      <circle cx="100" cy="127" r="11" fill="#2b74c4" />
      <rect x="120" y="122" width="60" height="7" rx="3" fill={LINE} /><rect x="198" y="122" width="28" height="7" rx="3" fill={LINE} />
      <rect x="82" y="152" width="156" height="0" fill="none" />
    </Frame>
  ),
  // P2P: list of offers
  people: (
    <Frame>
      {[48, 98, 148].map((y, i) => (
        <g key={y}>
          <rect x="28" y={y} width="264" height="38" rx="8" fill={PANEL} />
          <circle cx="50" cy={y + 19} r="12" fill={i === 1 ? GREEN : i === 0 ? '#2b74c4' : '#c48a2b'} />
          <rect x="72" y={y + 10} width="70" height="6" rx="3" fill={LINE} />
          <rect x="72" y={y + 22} width="46" height="6" rx="3" fill={TXT} />
          <rect x="236" y={y + 11} width="44" height="16" rx="8" fill={GREEN} />
        </g>
      ))}
    </Frame>
  ),
  // No tech: everything running / all green
  bolt: (
    <Frame>
      <circle cx="160" cy="84" r="34" fill="none" stroke={GREEN} strokeWidth="4" />
      <path d="M146 84 l10 10 l20 -22" fill="none" stroke={GREEN} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {[{ x: 70, c: GREEN }, { x: 130, c: GREEN }, { x: 190, c: GREEN }].map((d) => (
        <g key={d.x}>
          <circle cx={d.x} cy="150" r="5" fill={d.c} />
          <rect x={d.x + 12} y="146" width="46" height="7" rx="3" fill={LINE} />
        </g>
      ))}
    </Frame>
  ),
};

export function FeatureCarousel({ items }: { items: readonly (readonly [string, string, string])[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' });
  };
  return (
    <div className={styles.carouselWrap}>
      <button type="button" className={styles.carBtn} onClick={() => scroll(-1)} aria-label="prev">‹</button>
      <div className={styles.carousel} ref={ref}>
        {items.map(([icon, title, desc]) => (
          <div key={title} className={styles.carCard}>
            <div className={styles.carMedia}>{ART[icon]}</div>
            <h3 className={styles.carTitle}>{title}</h3>
            <p className={styles.carDesc}>{desc}</p>
          </div>
        ))}
      </div>
      <button type="button" className={styles.carBtn} onClick={() => scroll(1)} aria-label="next">›</button>
    </div>
  );
}

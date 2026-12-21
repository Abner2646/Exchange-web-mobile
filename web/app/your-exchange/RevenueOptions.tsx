'use client';

// "Make money from": each way you get paid is a card with its own mock-UI (the revenue moment),
// plus the event and the "you charge ..." payoff. Honest (no fabricated earnings).
import styles from './launch.module.css';

type Trig = readonly [string, string, string];
type RevC = { title: string; triggers: readonly Trig[]; closing: string };

const BG = '#121722';
const PANEL = '#1b2230';
const LINE = '#333c4b';
const GREEN = '#4fd98a';
const TXT = '#5b6678';

const ROCKET = (<><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.79-.86.78-2.21-.05-3.01a2.18 2.18 0 0 0-2.95.01z" /><path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.9 12.9 0 0 1 22 2c0 2.72-.78 7.5-6 11a22 22 0 0 1-4 2z" /><path d="M9 12H5s.55-3.03 2-4c1.5-1 4 0 4 0" /><path d="M12 15v4s3.03-.55 4-2c1-1.5 0-4 0-4" /></>);

const REV_ART: Record<string, React.ReactNode> = {
  list: (
    <>
      <rect x="22" y="26" width="276" height="148" rx="12" fill={PANEL} />
      <circle cx="52" cy="62" r="15" fill={GREEN} />
      <rect x="78" y="54" width="86" height="8" rx="4" fill={LINE} /><rect x="78" y="70" width="52" height="6" rx="3" fill={TXT} />
      <line x1="36" y1="98" x2="284" y2="98" stroke={LINE} />
      <rect x="184" y="116" width="92" height="42" rx="10" fill={GREEN} opacity="0.14" />
      <rect x="184" y="116" width="92" height="42" rx="10" fill="none" stroke={GREEN} />
      <text x="230" y="144" textAnchor="middle" fill={GREEN} fontSize="22" fontWeight="800">$</text>
    </>
  ),
  star: (
    <>
      <rect x="22" y="26" width="276" height="148" rx="12" fill={PANEL} />
      <rect x="82" y="52" width="156" height="96" rx="12" fill={GREEN} opacity="0.1" />
      <rect x="90" y="60" width="140" height="80" rx="10" fill={BG} stroke={GREEN} />
      <circle cx="120" cy="100" r="15" fill={GREEN} />
      <rect x="146" y="88" width="64" height="8" rx="4" fill={LINE} /><rect x="146" y="106" width="42" height="6" rx="3" fill={TXT} />
      <path d="M214 52l3 6.2 6.8 1-5 4.8 1.2 6.8-6-3.2-6 3.2 1.2-6.8-5-4.8 6.8-1z" fill={GREEN} />
    </>
  ),
  percent: (
    <>
      <rect x="22" y="26" width="276" height="148" rx="12" fill={PANEL} />
      <rect x="40" y="44" width="240" height="32" rx="8" fill={BG} />
      <circle cx="60" cy="60" r="10" fill={GREEN} /><rect x="80" y="56" width="96" height="7" rx="3" fill={LINE} />
      <path d="M250 65l7-7 7 7" stroke={GREEN} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="160" cy="128" r="28" fill="none" stroke={LINE} strokeWidth="10" />
      <circle cx="160" cy="128" r="28" fill="none" stroke={GREEN} strokeWidth="10" strokeDasharray="52 176" strokeLinecap="round" transform="rotate(-90 160 128)" />
    </>
  ),
  rocket: (
    <>
      <rect x="22" y="26" width="276" height="148" rx="12" fill={PANEL} />
      <g transform="translate(136,42) scale(1.6)" stroke={GREEN} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">{ROCKET}</g>
      <rect x="40" y="132" width="240" height="16" rx="8" fill={LINE} />
      <rect x="40" y="132" width="166" height="16" rx="8" fill={GREEN} />
      <circle cx="60" cy="112" r="4" fill={GREEN} opacity="0.7" /><circle cx="86" cy="118" r="3" fill={GREEN} opacity="0.5" />
    </>
  ),
};

export function RevenueCardsA({ c }: { c: RevC }) {
  return (
    <>
      <div className={styles.revA}>
        {c.triggers.map(([icon, event, pay]) => (
          <div key={event} className={styles.revACard}>
            <div className={styles.revAMedia}>
              <svg viewBox="0 0 320 200" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden style={{ display: 'block' }}>
                <rect width="320" height="200" fill={BG} />{REV_ART[icon]}
              </svg>
            </div>
            <div className={styles.revABody}>
              <p className={styles.revAEvent}>{event}</p>
              <p className={styles.revAPay}>{pay}</p>
            </div>
          </div>
        ))}
      </div>
      <p className={styles.trigClose}>{c.closing}</p>
    </>
  );
}

'use client';

// White-label SALES landing (demand-test MVP).
// ICP: owner/manager of a crypto community who gets paid to promote other people's coins.
// Framework: customer = hero, BitFlow = guide. Leading emotion: GREED, additive angle.
// Voice: NEUTRAL Spanish (no voseo), short and punchy, benefit-first, no em-dashes, customer
// language (no 'rent', 'production', 'compliance', 'when you want'). 10 languages (see launchContent).
import { useState, useEffect } from 'react';
import { apiClient } from '@/shared/api';
import { RevenueCardsA } from './RevenueOptions';
import { FeatureCarousel } from './FeatureCarousel';
import { LangSwitcher } from './LangSwitcher';
import { HowItWorks } from './HowItWorks';
import { CONTENT, LANGS, SEC_FAQ, FORM_COMMUNITY, HERO_TITLE, PLAN_FEATS, PLANS_INCLUDED, POWERED_LINE, type LangCode } from './launchContent';
import styles from './launch.module.css';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEMO_URL = 'https://bitflow.community/';

export function LaunchLanding() {
  const [lang, setLang] = useState<LangCode>('en');
  useEffect(() => {
    const nav = (navigator.language || '').toLowerCase();
    const match = LANGS.find((l) => nav.startsWith(l.code));
    if (match) setLang(match.code);
  }, []);
  const t = CONTENT[lang];
  const heroT = HERO_TITLE[lang];

  const [wordIdx, setWordIdx] = useState(0);
  useEffect(() => {
    setWordIdx(0);
    const id = setInterval(() => setWordIdx((i) => (i + 1) % heroT.rot.length), 2200);
    return () => clearInterval(id);
  }, [heroT.rot.length, lang]);

  const [email, setEmail] = useState('');
  const [plan, setPlan] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');
  const [community, setCommunity] = useState('');

  async function submit(source: string) {
    if (!EMAIL_RE.test(email.trim())) { setErr(t.form.invalid); return; }
    setErr(''); setLoading(true);
    try {
      await apiClient.post('/launch/lead', { email: email.trim(), plan, source, locale: lang, community: community.trim() || undefined });
    } catch { /* best-effort; still thank the prospect */ }
    setLoading(false); setSent(true);
  }

  const choosePlan = (id: string) => {
    setPlan(id);
    const el = document.getElementById('start');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const Form = ({ source, big }: { source: string; big?: boolean }) => (
    sent ? (
      <p className={styles.formOk} role="status">{t.form.ok}</p>
    ) : (
      <div className={`${styles.form} ${big ? styles.formBig : ''}`}>
        <input type="email" className={styles.input} placeholder={t.form.placeholder} value={email} onChange={(e) => setEmail(e.target.value)} aria-label="email" />
        <button type="button" className={styles.btnPrimary} onClick={() => submit(source)} disabled={loading}>
          {loading ? t.form.sending : t.form.btn}
        </button>
        <input type="text" className={`${styles.input} ${styles.inputWide}`} placeholder={FORM_COMMUNITY[lang]} value={community} onChange={(e) => setCommunity(e.target.value)} aria-label="community" />
        {err && <span className={styles.formErr} role="alert">{err}</span>}
      </div>
    )
  );

  return (
    <div className={styles.page}>
      <div className={styles.topbar}>
        <span className={styles.brand}>BitFlow <em>White-Label</em></span>
        <div className={styles.topActions}>
          <LangSwitcher value={lang} onChange={setLang} />
          <a className={styles.topCta} href="#start">{t.nav.cta}</a>
        </div>
      </div>

      <section className={styles.hero}>
        <span className={styles.badge}>{t.hero.badge}</span>
        <h1 className={styles.h1}>
          {heroT.pre}
          <span key={wordIdx} className={styles.rotWord}>{heroT.rot[wordIdx]}</span>
          {heroT.post}
        </h1>
        <p className={styles.lead}>{t.hero.sub}</p>
        <a className={styles.btnPrimary} href="#start">{t.hero.ctaBtn}</a>
        <div className={styles.heroLinks}>
          <a className={styles.demoLink} href={DEMO_URL} target="_blank" rel="noopener noreferrer">{t.hero.demo}</a>
        </div>
      </section>

      <section className={styles.statsRow}>
        {t.stats.map(([n, l]) => (
          <div key={l} className={styles.stat}><span className={styles.statN}>{n}</span><span className={styles.statL}>{l}</span></div>
        ))}
      </section>

      <section className={styles.section}>
        <h2 className={styles.h2}>{t.setup.title}</h2>
        <p className={styles.setupBody}>{t.setup.body}</p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.h2}>{t.revenue.title}</h2>
        <RevenueCardsA c={t.revenue} />
      </section>

      <section className={styles.section}>
        <h2 className={styles.h2}>{t.featuresTitle}</h2>
        <FeatureCarousel items={t.features} />
      </section>

      <HowItWorks lang={lang} />

      <section className={styles.appSection}>
        <div className={styles.appText}>
          <h2 className={styles.appTitle}>{t.rules.title}</h2>
          <p className={styles.appBody}>{t.rules.body}</p>
        </div>
        <div className={styles.rulesArt}>
          <svg viewBox="0 0 320 200" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" aria-hidden style={{ display: 'block' }}>
            <rect x="14" y="18" width="292" height="164" rx="14" fill="#1b2230" stroke="#333c4b" />
            <circle cx="46" cy="50" r="14" fill="#4fd98a" />
            <rect x="68" y="43" width="78" height="8" rx="4" fill="#333c4b" />
            <rect x="68" y="57" width="46" height="6" rx="3" fill="#5b6678" />
            <polyline points="40,112 72,100 104,106 140,84 176,94 212,72 248,80 284,64" fill="none" stroke="#4fd98a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            <text x="40" y="152" fill="#4fd98a" fontSize="30" fontWeight="800">$0.0428</text>
            <g stroke="#4fd98a" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M252 138 l8 -8 l8 8" />
              <path d="M252 158 l8 8 l8 -8" />
            </g>
            <line x1="40" y1="172" x2="284" y2="172" stroke="#333c4b" strokeWidth="4" strokeLinecap="round" />
            <line x1="40" y1="172" x2="214" y2="172" stroke="#4fd98a" strokeWidth="4" strokeLinecap="round" />
            <circle cx="214" cy="172" r="8" fill="#4fd98a" stroke="#0e1116" strokeWidth="2" />
          </svg>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.h2}>{t.pricingTitle}</h2>
        <p className={styles.roiSub}>{t.pricingSub}</p>
        <div className={styles.plans}>
          {t.plans.map((p) => (
            <div key={p.id} className={`${styles.plan} ${p.popular ? styles.planPop : ''}`}>
              {p.popular && <span className={styles.planBadge}>{t.popular}</span>}
              <h3 className={styles.planName}>{p.name}</h3>
              <div className={styles.planPrice}>{p.prefix && <small className={styles.pricePrefix}>{p.prefix} </small>}{p.price}<span>{p.per}</span></div>
              <span className={styles.planRunning}>{p.running}</span>
              <ul className={styles.planFeats}>
                {(PLAN_FEATS[lang]?.[p.id] ?? p.feats).map((f) => <li key={f}>{f}</li>)}
              </ul>
              <button type="button" className={p.popular ? styles.btnPrimary : styles.btnGhost} onClick={() => choosePlan(p.id)}>{p.cta}</button>
            </div>
          ))}
        </div>
        <p className={styles.plansIncluded}>{PLANS_INCLUDED[lang]}</p>
      </section>

      <section className={styles.privacy}>
        <p>{t.privacy}</p>
      </section>

      <section className={styles.appSectionPlain}>
        <div className={styles.appText}>
          <span className={styles.appBadge}>{t.app.badge}</span>
          <h2 className={styles.appTitle}>{t.app.title}</h2>
          <p className={styles.appBody}>{t.app.body}</p>
        </div>
        <img src="/images/phone-mockup.png" alt="BitFlow mobile" className={styles.appImg} loading="lazy" />
      </section>

      <section className={styles.section}>
        <h2 className={styles.h2}>{t.proofTitle}</h2>
        <div className={styles.testimonials}>
          {t.testimonials.map(([q, a]) => (
            <blockquote key={a} className={styles.testimonial}><p>{q}</p><cite>{a}</cite></blockquote>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.h2}>{t.faqTitle}</h2>
        <div className={styles.faq}>
          {t.faq.map(([q, a]) => (
            <details key={q} className={styles.faqItem}><summary>{q}</summary><p>{a}</p></details>
          ))}
          <details className={styles.faqItem}><summary>{SEC_FAQ[lang][0]}</summary><p>{SEC_FAQ[lang][1]}</p></details>
        </div>
      </section>

      <section id="start" className={styles.final}>
        <h2 className={styles.h2}>{t.finalTitle}</h2>
        <p className={styles.lead}>{t.finalSub}</p>
        {plan && !sent && <p className={styles.planPicked}> → {t.plans.find((p) => p.id === plan)?.name}</p>}
        <Form source="final" big />
      </section>

      <footer className={styles.landFoot}>
        <div className={styles.poweredBy}>
          <span className={styles.poweredLabel}>Powered by</span>
          <a className={styles.norvexLogoChip} href="https://www.norvex.dev/" target="_blank" rel="noopener noreferrer"><img src="/images/norvex.png" alt="Norvex" /></a>
        </div>
        <p className={styles.poweredLine}>{POWERED_LINE[lang]}</p>
        <span className={styles.copyLine}>© {new Date().getFullYear()} BitFlow</span>
      </footer>

      {!sent && <a href="#start" className={styles.stickyCta}>{t.form.btn}</a>}
    </div>
  );
}

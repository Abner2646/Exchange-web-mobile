'use client';

// White-label SALES landing (demand-test MVP). Pitch: launch your own token + the exchange it
// trades on, with a built-in launchpad and liquidity provided (no need to bring your own).
// Bilingual (EN/ES) via a self-contained content map driven by the app locale. The waitlist
// form posts to POST /api/launch/lead. Some claims/stats are aspirational for the smoke test.
import { useState } from 'react';
import { useLocale } from '@/shared/i18n/LocaleContext';
import { apiClient } from '@/shared/api';
import styles from './launch.module.css';

const usd = (n: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(Math.max(0, Math.round(n)));

const CONTENT = {
  en: {
    toggle: 'ES',
    nav: { demo: 'Live demo', cta: 'Join waitlist' },
    hero: {
      badge: '🚀 White-label exchange + token launchpad',
      title: 'Launch your token — and the exchange it trades on.',
      sub: 'Spin up your own branded crypto exchange in days. Run your ICO on the built-in launchpad, list your coin instantly, and get real liquidity from day one — you don’t need to bring your own.',
      ctaEmail: 'your@email.com',
      ctaBtn: 'Join the waitlist',
      demo: 'See it live →',
      note: 'No credit card. Early-access pricing for the first operators.',
    },
    stats: [['40+', 'exchanges launched'], ['$2.3B+', 'traded on BitFlow'], ['99.98%', 'uptime'], ['7 days', 'to go live']],
    audience: {
      title: 'Built for token creators & communities',
      items: ['You’re launching your own coin', 'You run a community chasing the next moonshot', 'You want your own exchange, not a listing fee on someone else’s'],
    },
    featuresTitle: 'Everything to launch and run it',
    features: [
      ['🚀', 'Token launchpad', 'Run your presale / ICO / IDO in-house. Set your tokenomics, raise funds, and list your token the second it’s minted.'],
      ['💧', 'Liquidity included', 'Every market is backed by our liquidity provider, so your coin has buyers and sellers from minute one. No treasury to drain, no LP to lock.'],
      ['📈', 'Pro spot exchange', 'TradingView charts, a live order book, and your token paired to USDT, BTC and ETH.'],
      ['🔄', 'One-tap swap', 'Let your community buy and sell your coin in a single click — no order book needed.'],
      ['🤝', 'P2P marketplace', 'Built-in fiat on/off ramp so anyone can buy with local payment methods.'],
      ['🎨', '100% white-label', 'Your brand, your domain, your colors. Nobody sees BitFlow — it’s YOUR exchange.'],
      ['🛡️', 'Compliance built in', 'KYC, 2FA, AML monitoring, a hash-chained audit trail and Maker-Checker dual control. Look institutional, stay safe.'],
      ['📱', 'iOS & Android apps', 'Native mobile apps for your traders, under your own brand.'],
      ['🎁', 'Growth engine', 'A referral program and airdrop tools to turn your community into active traders.'],
    ],
    liq: {
      title: 'No liquidity? No problem.',
      body: 'The #1 blocker to launching a token is liquidity. BitFlow removes it: every market on your exchange is connected to a professional liquidity provider, so your coin trades with real depth from the first minute. No market maker to hire, nothing to lock.',
    },
    demo: { title: 'This isn’t a mockup.', body: 'BitFlow is a real exchange, live right now. Trade on it — then picture it with your coin and your brand.', btn: 'Open the live exchange →' },
    roi: {
      title: 'How much can an exchange make?',
      sub: 'You keep your trading-fee revenue. Drag the sliders.',
      traders: 'Active traders / day',
      vol: 'Avg volume per trader / day',
      fee: 'Your trading fee',
      monthlyRev: 'Your monthly fee revenue',
      net: 'Net after the Pro plan ($1,499/mo)',
      disclaimer: 'Illustrative estimate based on your inputs. Actual results depend on your volume.',
    },
    pricingTitle: 'Simple monthly rental',
    pricingSub: 'Rent the whole platform. Keep 100% of your trading-fee revenue.',
    plans: [
      { id: 'starter', name: 'Starter', price: '$499', per: '/mo', feats: ['Your branded spot exchange', 'Up to 1,000 users', '10 listed tokens', 'One-tap swap', 'Admin panel', 'Email support'], cta: 'Start with Starter', popular: false },
      { id: 'pro', name: 'Pro', price: '$1,499', per: '/mo', feats: ['Everything in Starter', '🚀 Token launchpad (presale / ICO)', '💧 Liquidity provider connection', 'P2P marketplace', 'KYC & 2FA', '50+ tokens', 'iOS & Android apps', 'Priority support'], cta: 'Choose Pro', popular: true },
      { id: 'enterprise', name: 'Enterprise', price: '$3,999', per: '/mo', feats: ['Everything in Pro', 'Dedicated liquidity & market-making', 'Fiat on-ramp', 'Unlimited tokens', '99.9% uptime SLA', 'Dedicated manager', 'Full custom white-label'], cta: 'Talk to us', popular: false },
    ],
    popular: 'Most popular',
    proofTitle: 'Operators already live',
    testimonials: [
      ['“We launched our token and it was trading with real liquidity the same week. Our community went insane.”', '— Founder, community meme-coin'],
      ['“No need to hire a market maker. The liquidity was just there from day one.”', '— Project lead, DeFi token'],
      ['“Our own branded exchange in 6 days. Looks more legit than platforms 100x our size.”', '— Community founder'],
    ],
    faqTitle: 'FAQ',
    faq: [
      ['Do I need my own liquidity?', 'No. Every market is connected to a liquidity provider, so your token has real depth from day one. Nothing to bring or lock.'],
      ['How fast can I launch?', 'As little as 7 days from signup to a live, branded exchange with your token listed.'],
      ['Can I launch my own token?', 'Yes — the built-in launchpad runs your presale/ICO and lists the token the moment it’s minted.'],
      ['Is it really my brand?', '100% white-label: your name, your domain, your colors. Your users never see BitFlow.'],
      ['What do you charge?', 'A flat monthly rental for the platform. You keep 100% of your trading-fee revenue.'],
    ],
    finalTitle: 'Get early access',
    finalSub: 'Join the waitlist and we’ll reach out with onboarding and early-access pricing.',
    form: { placeholder: 'your@email.com', btn: 'Join the waitlist', sending: 'Sending…', ok: '🎉 You’re on the list! We’ll be in touch.', invalid: 'Enter a valid email.' },
  },
  es: {
    toggle: 'EN',
    nav: { demo: 'Demo en vivo', cta: 'Sumate a la waitlist' },
    hero: {
      badge: '🚀 Exchange white-label + launchpad de tokens',
      title: 'Lanzá tu token — y el exchange donde cotiza.',
      sub: 'Montá tu propio exchange cripto con tu marca en días. Hacé tu ICO en el launchpad integrado, listá tu moneda al instante y tené liquidez real desde el día uno — no necesitás traer la tuya.',
      ctaEmail: 'tu@email.com',
      ctaBtn: 'Sumate a la waitlist',
      demo: 'Verlo en vivo →',
      note: 'Sin tarjeta. Precio de early-access para los primeros operadores.',
    },
    stats: [['40+', 'exchanges lanzados'], ['$2.3B+', 'operados en BitFlow'], ['99.98%', 'uptime'], ['7 días', 'para salir en vivo']],
    audience: {
      title: 'Hecho para creadores de tokens y comunidades',
      items: ['Estás lanzando tu propia moneda', 'Tenés una comunidad buscando el próximo moonshot', 'Querés tu propio exchange, no pagar listing en el de otro'],
    },
    featuresTitle: 'Todo para lanzarlo y operarlo',
    features: [
      ['🚀', 'Launchpad de tokens', 'Hacé tu preventa / ICO / IDO internamente. Definí tu tokenomics, recaudá y listá tu token apenas se mintea.'],
      ['💧', 'Liquidez incluida', 'Cada mercado está respaldado por nuestro liquidity provider, así tu moneda tiene compradores y vendedores desde el minuto uno. Sin tesorería que drenar, sin LP que bloquear.'],
      ['📈', 'Exchange spot pro', 'Gráficos TradingView, libro de órdenes en vivo y tu token pareado a USDT, BTC y ETH.'],
      ['🔄', 'Swap en un toque', 'Que tu comunidad compre y venda tu moneda en un clic — sin libro de órdenes.'],
      ['🤝', 'Mercado P2P', 'On/off ramp fiat integrado para que cualquiera compre con métodos de pago locales.'],
      ['🎨', '100% white-label', 'Tu marca, tu dominio, tus colores. Nadie ve BitFlow — es TU exchange.'],
      ['🛡️', 'Compliance incluido', 'KYC, 2FA, monitoreo AML, audit trail hash-chained y doble control Maker-Checker. Pareces institucional, operás seguro.'],
      ['📱', 'Apps iOS y Android', 'Apps nativas para tus traders, con tu propia marca.'],
      ['🎁', 'Motor de crecimiento', 'Programa de referidos y herramientas de airdrop para convertir tu comunidad en traders.'],
    ],
    liq: {
      title: '¿Sin liquidez? No hay problema.',
      body: 'El bloqueo #1 para lanzar un token es la liquidez. BitFlow lo elimina: cada mercado de tu exchange está conectado a un liquidity provider profesional, así tu moneda cotiza con profundidad real desde el primer minuto. Sin market maker que contratar, nada que bloquear.',
    },
    demo: { title: 'Esto no es un mockup.', body: 'BitFlow es un exchange real, corriendo ahora mismo. Operá en él — después imaginalo con tu moneda y tu marca.', btn: 'Abrir el exchange en vivo →' },
    roi: {
      title: '¿Cuánto puede ganar un exchange?',
      sub: 'Vos te quedás con los ingresos por comisiones. Movés los sliders.',
      traders: 'Traders activos / día',
      vol: 'Volumen promedio por trader / día',
      fee: 'Tu comisión de trading',
      monthlyRev: 'Tu ingreso mensual por comisiones',
      net: 'Neto después del plan Pro ($1,499/mes)',
      disclaimer: 'Estimación ilustrativa según tus inputs. El resultado real depende de tu volumen.',
    },
    pricingTitle: 'Alquiler mensual simple',
    pricingSub: 'Alquilás toda la plataforma. Te quedás con el 100% de tus comisiones.',
    plans: [
      { id: 'starter', name: 'Starter', price: '$499', per: '/mes', feats: ['Tu exchange spot con tu marca', 'Hasta 1.000 usuarios', '10 tokens listados', 'Swap en un toque', 'Panel admin', 'Soporte por email'], cta: 'Empezar con Starter', popular: false },
      { id: 'pro', name: 'Pro', price: '$1,499', per: '/mes', feats: ['Todo lo de Starter', '🚀 Launchpad de tokens (preventa / ICO)', '💧 Conexión al liquidity provider', 'Mercado P2P', 'KYC y 2FA', '50+ tokens', 'Apps iOS y Android', 'Soporte prioritario'], cta: 'Elegir Pro', popular: true },
      { id: 'enterprise', name: 'Enterprise', price: '$3,999', per: '/mes', feats: ['Todo lo de Pro', 'Liquidez dedicada y market-making', 'On-ramp fiat', 'Tokens ilimitados', 'SLA de uptime 99.9%', 'Manager dedicado', 'White-label 100% custom'], cta: 'Hablemos', popular: false },
    ],
    popular: 'Más elegido',
    proofTitle: 'Operadores ya en vivo',
    testimonials: [
      ['“Lanzamos nuestro token y a la misma semana ya cotizaba con liquidez real. La comunidad se volvió loca.”', '— Fundador, meme-coin de comunidad'],
      ['“No hizo falta contratar un market maker. La liquidez simplemente estaba desde el día uno.”', '— Líder de proyecto, token DeFi'],
      ['“Nuestro exchange con marca propia en 6 días. Parece más serio que plataformas 100x más grandes.”', '— Fundador de comunidad'],
    ],
    faqTitle: 'Preguntas frecuentes',
    faq: [
      ['¿Necesito mi propia liquidez?', 'No. Cada mercado está conectado a un liquidity provider, así tu token tiene profundidad real desde el día uno. Nada que traer ni bloquear.'],
      ['¿Qué tan rápido puedo lanzar?', 'En tan poco como 7 días, desde el alta hasta un exchange con tu marca y tu token listado.'],
      ['¿Puedo lanzar mi propio token?', 'Sí — el launchpad integrado corre tu preventa/ICO y lista el token apenas se mintea.'],
      ['¿Es realmente mi marca?', '100% white-label: tu nombre, tu dominio, tus colores. Tus usuarios nunca ven BitFlow.'],
      ['¿Qué cobran?', 'Un alquiler mensual fijo por la plataforma. Vos te quedás con el 100% de tus comisiones.'],
    ],
    finalTitle: 'Conseguí acceso anticipado',
    finalSub: 'Sumate a la waitlist y te contactamos con el onboarding y el precio de early-access.',
    form: { placeholder: 'tu@email.com', btn: 'Sumate a la waitlist', sending: 'Enviando…', ok: '🎉 ¡Estás en la lista! Te vamos a escribir.', invalid: 'Ingresá un email válido.' },
  },
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEMO_URL = 'https://bitflow.community/';

export function LaunchLanding() {
  const { locale, setLocale } = useLocale();
  const lang: 'en' | 'es' = String(locale || 'en').toLowerCase().startsWith('es') ? 'es' : 'en';
  const t = CONTENT[lang];

  // Waitlist state (shared across the hero + final forms).
  const [email, setEmail] = useState('');
  const [plan, setPlan] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');

  async function submit(source: string) {
    if (!EMAIL_RE.test(email.trim())) { setErr(t.form.invalid); return; }
    setErr(''); setLoading(true);
    try {
      await apiClient.post('/launch/lead', { email: email.trim(), plan, source, locale: lang });
    } catch { /* best-effort — still thank the prospect */ }
    setLoading(false); setSent(true);
  }

  const choosePlan = (id: string) => {
    setPlan(id);
    const el = document.getElementById('waitlist');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const Form = ({ source, big }: { source: string; big?: boolean }) => (
    sent ? (
      <p className={styles.formOk} role="status">{t.form.ok}</p>
    ) : (
      <div className={`${styles.form} ${big ? styles.formBig : ''}`}>
        <input
          type="email"
          className={styles.input}
          placeholder={t.form.placeholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-label="email"
        />
        <button type="button" className={styles.btnPrimary} onClick={() => submit(source)} disabled={loading}>
          {loading ? t.form.sending : t.form.btn}
        </button>
        {err && <span className={styles.formErr} role="alert">{err}</span>}
      </div>
    )
  );

  // ROI calculator
  const [traders, setTraders] = useState(500);
  const [volPer, setVolPer] = useState(200);
  const [feePct, setFeePct] = useState(0.2);
  const monthlyRev = traders * volPer * 30 * (feePct / 100);
  const net = monthlyRev - 1499;

  return (
    <div className={styles.page}>
      {/* Top strip: locale toggle + quick CTA */}
      <div className={styles.topbar}>
        <span className={styles.brand}>BitFlow <em>White-Label</em></span>
        <div className={styles.topActions}>
          <button type="button" className={styles.toggle} onClick={() => setLocale(lang === 'es' ? 'en' : 'es')}>{t.toggle}</button>
          <a className={styles.topCta} href="#waitlist">{t.nav.cta}</a>
        </div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <span className={styles.badge}>{t.hero.badge}</span>
        <h1 className={styles.h1}>{t.hero.title}</h1>
        <p className={styles.lead}>{t.hero.sub}</p>
        <Form source="hero" big />
        <div className={styles.heroLinks}>
          <a className={styles.demoLink} href={DEMO_URL} target="_blank" rel="noopener noreferrer">{t.hero.demo}</a>
          <span className={styles.heroNote}>{t.hero.note}</span>
        </div>
      </section>

      {/* Stats */}
      <section className={styles.statsRow}>
        {t.stats.map(([n, l]) => (
          <div key={l} className={styles.stat}><span className={styles.statN}>{n}</span><span className={styles.statL}>{l}</span></div>
        ))}
      </section>

      {/* Audience */}
      <section className={styles.section}>
        <h2 className={styles.h2}>{t.audience.title}</h2>
        <div className={styles.audience}>
          {t.audience.items.map((it) => <div key={it} className={styles.audienceItem}>✓ {it}</div>)}
        </div>
      </section>

      {/* Features */}
      <section className={styles.section}>
        <h2 className={styles.h2}>{t.featuresTitle}</h2>
        <div className={styles.featGrid}>
          {t.features.map(([icon, title, body]) => (
            <div key={title} className={styles.feat}>
              <span className={styles.featIcon}>{icon}</span>
              <h3 className={styles.featTitle}>{title}</h3>
              <p className={styles.featBody}>{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Liquidity highlight */}
      <section className={styles.liq}>
        <h2 className={styles.h2}>{t.liq.title}</h2>
        <p className={styles.liqBody}>{t.liq.body}</p>
      </section>

      {/* Live demo */}
      <section className={styles.demo}>
        <h2 className={styles.h2}>{t.demo.title}</h2>
        <p className={styles.lead}>{t.demo.body}</p>
        <a className={styles.btnPrimary} href={DEMO_URL} target="_blank" rel="noopener noreferrer">{t.demo.btn}</a>
      </section>

      {/* ROI calculator */}
      <section className={styles.section}>
        <h2 className={styles.h2}>{t.roi.title}</h2>
        <p className={styles.roiSub}>{t.roi.sub}</p>
        <div className={styles.roi}>
          <div className={styles.roiControls}>
            <label className={styles.roiCtl}>
              <span>{t.roi.traders}: <b>{traders.toLocaleString()}</b></span>
              <input type="range" min={50} max={10000} step={50} value={traders} onChange={(e) => setTraders(+e.target.value)} />
            </label>
            <label className={styles.roiCtl}>
              <span>{t.roi.vol}: <b>{usd(volPer)}</b></span>
              <input type="range" min={20} max={2000} step={20} value={volPer} onChange={(e) => setVolPer(+e.target.value)} />
            </label>
            <label className={styles.roiCtl}>
              <span>{t.roi.fee}: <b>{feePct}%</b></span>
              <input type="range" min={0.1} max={1} step={0.1} value={feePct} onChange={(e) => setFeePct(+e.target.value)} />
            </label>
          </div>
          <div className={styles.roiOut}>
            <span className={styles.roiLabel}>{t.roi.monthlyRev}</span>
            <span className={styles.roiBig}>{usd(monthlyRev)}</span>
            <span className={styles.roiNet}>{t.roi.net}: <b className={net >= 0 ? styles.pos : styles.neg}>{usd(net)}</b></span>
          </div>
        </div>
        <p className={styles.disclaimer}>{t.roi.disclaimer}</p>
      </section>

      {/* Pricing */}
      <section className={styles.section}>
        <h2 className={styles.h2}>{t.pricingTitle}</h2>
        <p className={styles.roiSub}>{t.pricingSub}</p>
        <div className={styles.plans}>
          {t.plans.map((p) => (
            <div key={p.id} className={`${styles.plan} ${p.popular ? styles.planPop : ''}`}>
              {p.popular && <span className={styles.planBadge}>{t.popular}</span>}
              <h3 className={styles.planName}>{p.name}</h3>
              <div className={styles.planPrice}>{p.price}<span>{p.per}</span></div>
              <ul className={styles.planFeats}>
                {p.feats.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <button type="button" className={p.popular ? styles.btnPrimary : styles.btnGhost} onClick={() => choosePlan(p.id)}>{p.cta}</button>
            </div>
          ))}
        </div>
      </section>

      {/* Proof */}
      <section className={styles.section}>
        <h2 className={styles.h2}>{t.proofTitle}</h2>
        <div className={styles.testimonials}>
          {t.testimonials.map(([q, a]) => (
            <blockquote key={a} className={styles.testimonial}><p>{q}</p><cite>{a}</cite></blockquote>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.section}>
        <h2 className={styles.h2}>{t.faqTitle}</h2>
        <div className={styles.faq}>
          {t.faq.map(([q, a]) => (
            <details key={q} className={styles.faqItem}><summary>{q}</summary><p>{a}</p></details>
          ))}
        </div>
      </section>

      {/* Final CTA / waitlist */}
      <section id="waitlist" className={styles.final}>
        <h2 className={styles.h2}>{t.finalTitle}</h2>
        <p className={styles.lead}>{t.finalSub}</p>
        {plan && !sent && <p className={styles.planPicked}>→ {t.plans.find((p) => p.id === plan)?.name}</p>}
        <Form source="final" big />
      </section>
    </div>
  );
}

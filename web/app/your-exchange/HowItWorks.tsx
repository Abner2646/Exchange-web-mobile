'use client';

// "How it works" — a 3-step path that removes the "how do I actually get this?" uncertainty.
// Self-contained content (10 languages) so it stays out of the main content map.
import styles from './launch.module.css';
import type { LangCode } from './launchContent';

const ICONS: Record<string, React.ReactNode> = {
  brand: (<><path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z" /><circle cx="7.6" cy="7.6" r="1.3" /></>),
  bolt: (<path d="M13 2L4 14h7l-1 8 9-12h-7z" />),
  percent: (<><line x1="19" y1="5" x2="5" y2="19" /><circle cx="6.5" cy="6.5" r="2.5" /><circle cx="17.5" cy="17.5" r="2.5" /></>),
};

const HOW: Record<LangCode, { title: string; steps: string[][] }> = {
  en: { title: 'How it works', steps: [['brand', 'Tell us your brand', 'Your name, your domain, your colors.'], ['bolt', 'We set it up', 'Your exchange goes live, with liquidity included. Nothing to build.'], ['percent', 'Your community trades', 'List coins, charge fees, and the money is yours.']] },
  es: { title: 'Cómo funciona', steps: [['brand', 'Dinos tu marca', 'Tu nombre, tu dominio, tus colores.'], ['bolt', 'Lo configuramos', 'Tu exchange queda en vivo, con liquidez incluida. Nada que programar.'], ['percent', 'Tu comunidad opera', 'Listas monedas, cobras comisiones y el dinero es tuyo.']] },
  pt: { title: 'Como funciona', steps: [['brand', 'Diga sua marca', 'Seu nome, seu domínio, suas cores.'], ['bolt', 'Nós configuramos', 'Sua exchange fica no ar, com liquidez incluída. Nada para programar.'], ['percent', 'Sua comunidade opera', 'Lista moedas, cobra comissões e o dinheiro é seu.']] },
  zh: { title: '如何运作', steps: [['brand', '告诉我们你的品牌', '你的名字、你的域名、你的配色。'], ['bolt', '我们来搭建', '你的交易所上线，含流动性。无需开发。'], ['percent', '你的社区开始交易', '上币、收手续费，钱都是你的。']] },
  ru: { title: 'Как это работает', steps: [['brand', 'Скажите свой бренд', 'Ваше имя, ваш домен, ваши цвета.'], ['bolt', 'Мы всё настроим', 'Ваша биржа запускается, с ликвидностью. Ничего не нужно разрабатывать.'], ['percent', 'Сообщество торгует', 'Листите монеты, берите комиссии, деньги ваши.']] },
  tr: { title: 'Nasıl çalışır', steps: [['brand', 'Markanı söyle', 'Senin adın, alan adın, renklerin.'], ['bolt', 'Biz kuralım', 'Borsan likiditesiyle yayına girer. Kuracak bir şey yok.'], ['percent', 'Topluluğun işlem yapsın', 'Coin listele, komisyon al, para senin.']] },
  ko: { title: '이렇게 됩니다', steps: [['brand', '브랜드를 알려주세요', '당신의 이름, 도메인, 색상.'], ['bolt', '저희가 세팅합니다', '유동성 포함해 거래소가 바로 오픈됩니다. 개발할 것이 없습니다.'], ['percent', '커뮤니티가 거래합니다', '코인을 상장하고 수수료를 받으면 돈은 당신 것.']] },
  vi: { title: 'Cách hoạt động', steps: [['brand', 'Cho chúng tôi biết thương hiệu', 'Tên bạn, tên miền, màu của bạn.'], ['bolt', 'Chúng tôi dựng', 'Sàn của bạn lên sóng, kèm thanh khoản. Không phải xây gì.'], ['percent', 'Cộng đồng giao dịch', 'Niêm yết coin, thu phí, tiền là của bạn.']] },
  id: { title: 'Cara kerjanya', steps: [['brand', 'Beri tahu merekmu', 'Namamu, domainmu, warnamu.'], ['bolt', 'Kami yang menyiapkan', 'Bursamu tayang, lengkap dengan likuiditas. Tak ada yang perlu dibangun.'], ['percent', 'Komunitasmu bertransaksi', 'Listing koin, tarik komisi, uangnya milikmu.']] },
  fr: { title: 'Comment ça marche', steps: [['brand', 'Donnez votre marque', 'Votre nom, votre domaine, vos couleurs.'], ['bolt', 'On le configure', 'Votre exchange passe en ligne, avec la liquidité. Rien à développer.'], ['percent', 'Votre communauté trade', 'Listez des coins, prenez des commissions, l’argent est à vous.']] },
};

export function HowItWorks({ lang }: { lang: LangCode }) {
  const c = HOW[lang] ?? HOW.en;
  return (
    <section className={styles.section}>
      <h2 className={styles.h2}>{c.title}</h2>
      <div className={styles.how}>
        {c.steps.map(([icon, title, body], i) => (
          <div key={title} className={styles.howStep}>
            <div className={styles.howIcon}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden>{ICONS[icon]}</svg>
              <span className={styles.howNum}>{i + 1}</span>
            </div>
            <h3 className={styles.howTitle}>{title}</h3>
            <p className={styles.howBody}>{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

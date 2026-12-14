import type { Metadata } from 'next';
import { LaunchLanding } from './LaunchLanding';

export const metadata: Metadata = {
  title: 'Launch your own crypto exchange & token — BitFlow White-Label',
  description:
    'Launch your own branded crypto exchange AND your token in days. Built-in launchpad for your ICO/presale, instant liquidity from our liquidity provider — no need to bring your own. Spot, swap, P2P, KYC and compliance included.',
  alternates: { canonical: '/launch' },
  openGraph: {
    title: 'BitFlow White-Label — launch your exchange & token',
    description:
      'Run your own crypto exchange and token launchpad with built-in liquidity. No liquidity of your own required.',
    url: 'https://bitflow.community/launch',
    siteName: 'BitFlow',
    type: 'website',
  },
};

export default function LaunchPage() {
  return <LaunchLanding />;
}

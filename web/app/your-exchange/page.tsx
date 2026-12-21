import type { Metadata } from 'next';
import { LaunchLanding } from './LaunchLanding';

export const metadata: Metadata = {
  title: 'Your own crypto exchange',
  description:
    'Your own branded crypto exchange. The coins you promote trade on your platform and the fees are yours: listing, trading and launches. Liquidity handled, no tech needed.',
  alternates: { canonical: '/your-exchange' },
  openGraph: {
    title: 'BitFlow White-Label: your own crypto exchange',
    description:
      'The coins you promote trade on your own platform and the fees are yours. Liquidity handled, no tech needed.',
    url: 'https://bitflow.community/your-exchange',
    siteName: 'BitFlow',
    type: 'website',
  },
};

export default function LaunchPage() {
  return <LaunchLanding />;
}

import type { Metadata } from 'next';
import { buildPageMetadata } from '../../src/utils/pageMetadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Do Not Sell or Share My Personal Information | The Shadium',
  description:
    'Exercise your California Consumer Privacy Act (CCPA) rights and submit a request to opt out of the sale or sharing of personal information on The Shadium.',
  ogTitle: 'Do Not Sell or Share My Personal Information | The Shadium',
  ogDescription: 'CCPA opt-out request form for California residents.',
  path: '/do-not-sell',
  robots: {
    index: false,
    follow: true,
  },
});

export default function DoNotSellLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

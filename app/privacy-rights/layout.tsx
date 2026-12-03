import type { Metadata } from 'next';
import { buildPageMetadata } from '../../src/utils/pageMetadata';

export const metadata: Metadata = buildPageMetadata({
  title: 'Your Privacy Rights | The Shadium',
  description:
    'Manage your data on The Shadium. Export your data, request deletion, view your data inventory, and control analytics tracking in one place.',
  ogTitle: 'Your Privacy Rights | The Shadium',
  ogDescription: 'Tools to export, delete, and manage your personal data on The Shadium.',
  path: '/privacy-rights',
  robots: {
    index: false,
    follow: true,
  },
});

export default function PrivacyRightsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

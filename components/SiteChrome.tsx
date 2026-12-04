'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import GoogleAnalyticsLazy from './GoogleAnalyticsLazy';
import StickyTopNav from './StickyTopNav';
import FooterModern from './FooterModern';
import CookieBannerLazy from './CookieBannerLazy';
import DataRetentionInitializer from './DataRetentionInitializer';
import SkipLinks from './SkipLinks';
import ServiceWorkerRegistration from './ServiceWorkerRegistration';

interface SiteChromeProps {
  children: React.ReactNode;
}

/**
 * Renders full site navigation, footer, analytics, and cookie chrome on normal
 * pages, while stripping all chrome on `/embed/*` routes so iframe cards stay
 * self-contained, fast, and free of header/footer/banner/GA clutter.
 */
export default function SiteChrome({ children }: SiteChromeProps) {
  const pathname = usePathname();
  const isEmbed = pathname === '/embed' || Boolean(pathname?.startsWith('/embed/'));

  if (isEmbed) {
    return (
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
    );
  }

  return (
    <>
      <SkipLinks />
      <GoogleAnalyticsLazy />
      <ServiceWorkerRegistration />
      <DataRetentionInitializer />
      <StickyTopNav />
      <main id="main-content" tabIndex={-1}>
        <div id="root">{children}</div>
      </main>
      <FooterModern />
      <CookieBannerLazy />
    </>
  );
}

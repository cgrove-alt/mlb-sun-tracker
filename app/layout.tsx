import './globals.css';
// Perf: the five small global stylesheets (typography, heading-safety,
// vertical-rhythm, mobile-optimizations, accessibility-fixes) are consolidated
// into one file to cut render-blocking CSS round-trips. Cascade order preserved.
import '../src/styles/app-utilities.css';
import type { Metadata } from 'next';
import { MLB_COUNT } from '../src/data/venueCount';
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import GoogleAnalyticsLazy from '../components/GoogleAnalyticsLazy';
import { CriticalStylesInline } from './critical-styles-inline';
import StickyTopNav from '../components/StickyTopNav';
import FooterModern from '../components/FooterModern';
import CookieBannerLazy from '../components/CookieBannerLazy';
import DataRetentionInitializer from '../components/DataRetentionInitializer';
import SkipLinks from '../components/SkipLinks';
import ServiceWorkerRegistration from '../components/ServiceWorkerRegistration';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
  preload: true,
  adjustFontFallback: true,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-mono',
  display: 'swap',
  preload: false,
  adjustFontFallback: true,
});

// Build identifier stamped on every page (audit follow-up). Lets any bare-URL
// verification grep for the current deploy's git SHA and instantly detect stale
// edge/CDN cache serving an old build. Vercel sets VERCEL_GIT_COMMIT_SHA at
// build time; falls back to 'dev' locally.
// Note: prefer merge-commit (not squash) PR merges — a squash whose tree matches
// an already-built preview is deduped by Vercel and skips the production deploy.
const BUILD_ID = (process.env.VERCEL_GIT_COMMIT_SHA || process.env.NEXT_PUBLIC_BUILD_ID || 'dev').slice(0, 12);

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://theshadium.com'),
  title: 'The Shadium | Find Shaded Seats at MLB, NFL & MiLB Games',
  description: `See which seats are in the shade for your game: every section at all ${MLB_COUNT} MLB ballparks, inning by inning, plus sun and shade guides for MiLB and NFL venues.`,
  authors: [{ name: 'The Shadium Team' }],
  creator: 'The Shadium',
  publisher: 'The Shadium',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'The Shadium',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://theshadium.com',
    title: 'The Shadium | Find Shaded Seats at MLB, NFL & MiLB Games',
    description: `Sun and shade for every section at all ${MLB_COUNT} MLB ballparks, for any game, plus guides for MiLB and NFL venues.`,
    siteName: 'The Shadium',
    // OG image comes from the opengraph-image.tsx file convention (root default
    // + per-venue / per-league / per-post overrides) — not a hardcoded logo.
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Shadium | Find Shaded Seats at MLB, NFL & MiLB Games',
    description: `Sun and shade for every section at all ${MLB_COUNT} MLB ballparks, for any game, plus guides for MiLB and NFL venues.`,
    creator: '@theshadium',
    site: '@theshadium',
  },
  // No global canonical here — each page sets its own via alternates.canonical
  // in its generateMetadata() or metadata export.
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export function generateViewport() {
  return {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
    themeColor: '#0B1F3A',
    viewportFit: 'cover',
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <CriticalStylesInline />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/logo192.png" />
        <link rel="alternate" type="text/plain" title="LLMs.txt" href="/llms.txt" />

        {/* Build/deploy identity — for stale-cache detection on bare URLs */}
        <meta name="x-build-id" content={BUILD_ID} />

        {/* Resource hints for performance */}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://api.open-meteo.com" />
        <link rel="dns-prefetch" href="https://statsapi.mlb.com" />
      </head>
      <body className={`${inter.className} font-sans antialiased bg-canvas text-ink-900`}>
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
      </body>
    </html>
  );
}

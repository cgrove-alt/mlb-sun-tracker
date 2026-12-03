import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRightIcon,
  BrandLogo,
  HomeIcon,
  StadiumIcon,
  SunIcon,
} from '../src/components/Icons';

export const metadata: Metadata = {
  title: 'Page Not Found (404) | The Shadium',
  description:
    'The page you requested could not be found on The Shadium. Browse MLB, NFL, and MiLB stadium shade guides or return to the homepage.',
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: 'Page Not Found (404) | The Shadium',
    description:
      'The page you requested could not be found on The Shadium. Browse MLB, NFL, and MiLB stadium shade guides.',
    siteName: 'The Shadium',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Page Not Found (404) | The Shadium',
    description:
      'The page you requested could not be found on The Shadium. Browse MLB, NFL, and MiLB stadium shade guides.',
    site: '@theshadium',
    creator: '@theshadium',
  },
};

export default function NotFound() {
  return (
    <div
      className="not-found-page min-h-[calc(100vh-var(--site-header-height,64px))] flex flex-col items-center justify-center px-5 py-16 text-center text-white"
      style={{
        background:
          'radial-gradient(ellipse 68% 75% at 85% 10%, rgba(245, 158, 11, 0.2), transparent 62%), linear-gradient(135deg, #0b1f3a 0%, #102f57 52%, #15437d 100%)',
      }}
    >
      <div className="w-full max-w-[520px] rounded-[20px] border border-white/15 bg-white/[0.08] backdrop-blur-md p-8 md:p-11 shadow-elevated">
        <div className="flex justify-center mb-6">
          <BrandLogo variant="dark" size="md" />
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-400/20 border border-amber-300/30 text-amber-100 mb-4">
          <SunIcon size={13} />
          <span>Full Sun Exposure</span>
        </span>

        <h1 className="font-display text-[clamp(4rem,10vw,5.5rem)] font-extrabold leading-none tracking-tight text-white tabular-nums mt-0 mb-3">
          404
        </h1>

        <h2 className="font-display text-xl md:text-2xl font-bold text-white mt-0 mb-3">
          Page Not Found
        </h2>

        <p className="text-base text-slate-200 leading-relaxed mb-8">
          Looks like this page is out in the sun without any shade.
          Let&apos;s get you back to finding those shaded seats.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-[10px] bg-white text-brand-900 font-bold text-sm hover:bg-brand-50 transition-colors shadow-sm"
          >
            <HomeIcon size={16} />
            <span>Go to Homepage</span>
          </Link>

          <Link
            href="/stadiums"
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-[10px] border border-white/35 bg-white/10 text-white font-semibold text-sm hover:bg-white/20 transition-colors"
          >
            <StadiumIcon size={16} />
            <span>Browse Stadiums</span>
            <ArrowRightIcon size={15} />
          </Link>
        </div>
      </div>

      <div className="mt-8 text-sm text-slate-200">
        <p className="text-slate-300 mb-2">Popular destinations:</p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/guide" className="text-white font-medium underline underline-offset-4 hover:text-amber-200">
            Guides
          </Link>
          <span aria-hidden="true" className="text-slate-400">·</span>
          <Link href="/seats-shade-finder" className="text-white font-medium underline underline-offset-4 hover:text-amber-200">
            Shade Finder
          </Link>
          <span aria-hidden="true" className="text-slate-400">·</span>
          <Link href="/faq" className="text-white font-medium underline underline-offset-4 hover:text-amber-200">
            FAQs
          </Link>
          <span aria-hidden="true" className="text-slate-400">·</span>
          <Link href="/contact" className="text-white font-medium underline underline-offset-4 hover:text-amber-200">
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}

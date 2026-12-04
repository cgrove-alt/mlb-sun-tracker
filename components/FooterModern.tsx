'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { VENUE_COUNT } from '../src/data/venueCount';
import {
  BaseballIcon,
  BrandLogo,
  CloudSunIcon,
  FootballIcon,
  SunIcon,
} from '../src/components/Icons';

// Deterministic base year for SSR/initial hydration so static pages never
// trigger React hydration mismatches across New Year boundaries.
const BASE_COPYRIGHT_YEAR = 2026;

const FooterModern: React.FC = () => {
  const [currentYear, setCurrentYear] = useState<number>(BASE_COPYRIGHT_YEAR);

  useEffect(() => {
    const year = new Date().getFullYear();
    if (year > BASE_COPYRIGHT_YEAR) {
      setCurrentYear(year);
    }
  }, []);

  const linkClass =
    'text-sm text-ink-200 visited:text-ink-200 hover:text-white hover:underline underline-offset-4 transition-colors';

  return (
    <footer
      id="footer"
      className="mt-auto border-t border-white/10 bg-[#0B1F3A] text-white"
      role="contentinfo"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand Section */}
          <div>
            <div className="mb-3">
              <Link
                href="/"
                className="inline-flex items-center rounded-md text-white visited:text-white hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sun-500"
              >
                <BrandLogo variant="dark" size="sm" />
              </Link>
            </div>
            <p className="text-sm text-ink-200 leading-relaxed mb-4 max-w-xs">
              Find the shade for your game at {VENUE_COUNT} MLB, MiLB and NFL venues using solar geometry and venue architecture.
            </p>
            <p className="text-xs text-ink-300 mb-0">
              © {currentYear} The Shadium™. All rights reserved.
            </p>
          </div>

          {/* Stadium Hubs */}
          <div>
            <p className="font-display font-semibold text-white uppercase tracking-[0.08em] mb-3 text-xs">
              Stadiums &amp; Finder
            </p>
            <ul className="space-y-2 list-none p-0 m-0">
              <li className="m-0">
                <Link href="/seats-shade-finder" className={linkClass}>
                  Full Shade Finder
                </Link>
              </li>
              <li className="m-0">
                <Link href="/league/mlb" className={linkClass}>
                  MLB Ballparks
                </Link>
              </li>
              <li className="m-0">
                <Link href="/league/nfl" className={linkClass}>
                  NFL Stadiums
                </Link>
              </li>
              <li className="m-0">
                <Link href="/league/milb" className={linkClass}>
                  MiLB Parks
                </Link>
              </li>
              <li className="m-0">
                <Link href="/stadiums" className={linkClass}>
                  All Stadiums
                </Link>
              </li>
            </ul>
          </div>

          {/* Guides & Info */}
          <div>
            <p className="font-display font-semibold text-white uppercase tracking-[0.08em] mb-3 text-xs">
              Quick Links
            </p>
            <div className="grid grid-cols-2 gap-x-4">
              <ul className="space-y-2 list-none p-0 m-0">
                <li className="m-0">
                  <Link href="/guide" className={linkClass}>
                    Shade Guides
                  </Link>
                </li>
                <li className="m-0">
                  <Link href="/blog" className={linkClass}>
                    Blog
                  </Link>
                </li>
                <li className="m-0">
                  <Link href="/how-it-works" className={linkClass}>
                    How It Works
                  </Link>
                </li>
                <li className="m-0">
                  <Link href="/about" className={linkClass}>
                    About
                  </Link>
                </li>
                <li className="m-0">
                  <Link href="/faq" className={linkClass}>
                    FAQ
                  </Link>
                </li>
                <li className="m-0">
                  <Link href="/attributions" className={linkClass}>
                    Attributions
                  </Link>
                </li>
              </ul>
              <ul className="space-y-2 list-none p-0 m-0">
                <li className="m-0">
                  <Link href="/contact" className={linkClass}>
                    Contact
                  </Link>
                </li>
                <li className="m-0">
                  <Link href="/terms" className={linkClass}>
                    Terms
                  </Link>
                </li>
                <li className="m-0">
                  <Link href="/privacy" className={linkClass}>
                    Privacy
                  </Link>
                </li>
                <li className="m-0">
                  <Link href="/cookies" className={linkClass}>
                    Cookies
                  </Link>
                </li>
                <li className="m-0">
                  <Link href="/accessibility" className={linkClass}>
                    Accessibility
                  </Link>
                </li>
                <li className="m-0">
                  <Link href="/disclaimer" className={linkClass}>
                    Disclaimer
                  </Link>
                </li>
                <li className="m-0">
                  <Link href="/dmca" className={linkClass}>
                    DMCA
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Privacy Section */}
          <div>
            <p className="font-display font-semibold text-white uppercase tracking-[0.08em] mb-3 text-xs">
              Privacy Options
            </p>
            <ul className="space-y-2 list-none p-0 m-0">
              <li className="m-0">
                <Link href="/privacy#california" className={linkClass}>
                  California Privacy Rights
                </Link>
              </li>
              <li className="m-0">
                <Link href="/privacy#gdpr" className={linkClass}>
                  EU Privacy Rights
                </Link>
              </li>
              <li className="m-0">
                <button
                  type="button"
                  className="text-sm text-ink-200 hover:text-white hover:underline underline-offset-4 text-left transition-colors bg-transparent border-0 p-0 cursor-pointer"
                  onClick={() => {
                    if (
                      typeof window !== 'undefined' &&
                      (window as unknown as { showCookiePreferences?: () => void }).showCookiePreferences
                    ) {
                      (window as unknown as { showCookiePreferences: () => void }).showCookiePreferences();
                    }
                  }}
                >
                  Cookie Preferences
                </button>
              </li>
              <li className="m-0">
                <Link
                  href="/do-not-sell"
                  className="text-xs text-ink-300 visited:text-ink-300 hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  Do Not Sell My Info
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Attribution Strip */}
        <div className="mt-8 pt-6 border-t border-white/10">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
            <p className="text-xs text-ink-200 flex flex-wrap items-center gap-x-3 gap-y-1.5 m-0">
              <span className="inline-flex items-center gap-1.5">
                <BaseballIcon size={14} className="text-sun-500 shrink-0" />
                <span>MLB data: MLB Advanced Media</span>
              </span>
              <span aria-hidden="true" className="text-white/30">•</span>
              <span className="inline-flex items-center gap-1.5">
                <FootballIcon size={14} className="text-sun-500 shrink-0" />
                <span>NFL schedule: ESPN</span>
              </span>
              <span aria-hidden="true" className="text-white/30">•</span>
              <span className="inline-flex items-center gap-1.5">
                <CloudSunIcon size={14} className="text-sun-500 shrink-0" />
                <span>Weather: Open-Meteo</span>
              </span>
              <span aria-hidden="true" className="text-white/30">•</span>
              <span className="inline-flex items-center gap-1.5">
                <SunIcon size={14} className="text-sun-500 shrink-0" />
                <span>Sun: NREL Solar Position Algorithm</span>
              </span>
            </p>
            <p className="text-xs text-ink-300 m-0 shrink-0">
              Not affiliated with MLB, MiLB, or NFL. Calculations are estimates.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterModern;

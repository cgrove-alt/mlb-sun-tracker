'use client';

import React from 'react';
import Link from 'next/link';
import { VENUE_COUNT } from '../src/data/venueCount';

const FooterModern: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="mt-auto border-t border-ink-200 bg-white" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
          {/* Brand Section */}
          <div>
            <p className="text-lg font-bold text-ink-900 mb-2">The Shadium</p>
            <p className="text-sm text-ink-700 mb-3">
              Find the shade for your game at {VENUE_COUNT} MLB, MiLB and NFL venues.
            </p>
            <p className="text-xs text-ink-600">
              © {currentYear} The Shadium™. All rights reserved.
            </p>
          </div>

          {/* Stadium Hubs */}
          <div>
            <p className="font-semibold text-ink-900 mb-2 text-sm">Stadiums &amp; Finder</p>
            <ul className="space-y-1.5">
              <li><Link href="/seats-shade-finder" className="text-sm text-ink-700 hover:text-primary-700 transition-colors">Full Shade Finder</Link></li>
              <li><Link href="/league/mlb" className="text-sm text-ink-700 hover:text-primary-700 transition-colors">MLB Ballparks</Link></li>
              <li><Link href="/league/nfl" className="text-sm text-ink-700 hover:text-primary-700 transition-colors">NFL Stadiums</Link></li>
              <li><Link href="/league/milb" className="text-sm text-ink-700 hover:text-primary-700 transition-colors">MiLB Parks</Link></li>
              <li><Link href="/stadiums" className="text-sm text-ink-700 hover:text-primary-700 transition-colors">All Stadiums</Link></li>
            </ul>
          </div>

          {/* Guides & Info */}
          <div>
            <p className="font-semibold text-ink-900 mb-2 text-sm">Quick Links</p>
            <div className="grid grid-cols-2 gap-x-4">
              <ul className="space-y-1.5">
                <li><Link href="/guide" className="text-sm text-ink-700 hover:text-primary-700 transition-colors">Shade Guides</Link></li>
                <li><Link href="/blog" className="text-sm text-ink-700 hover:text-primary-700 transition-colors">Blog</Link></li>
                <li><Link href="/how-it-works" className="text-sm text-ink-700 hover:text-primary-700 transition-colors">How It Works</Link></li>
                <li><Link href="/faq" className="text-sm text-ink-700 hover:text-primary-700 transition-colors">FAQ</Link></li>
                <li><Link href="/attributions" className="text-sm text-ink-700 hover:text-primary-700 transition-colors">Attributions</Link></li>
              </ul>
              <ul className="space-y-1.5">
                <li><Link href="/contact" className="text-sm text-ink-700 hover:text-primary-700 transition-colors">Contact</Link></li>
                <li><Link href="/terms" className="text-sm text-ink-700 hover:text-primary-700 transition-colors">Terms</Link></li>
                <li><Link href="/privacy" className="text-sm text-ink-700 hover:text-primary-700 transition-colors">Privacy</Link></li>
                <li><Link href="/cookies" className="text-sm text-ink-700 hover:text-primary-700 transition-colors">Cookies</Link></li>
                <li><Link href="/accessibility" className="text-sm text-ink-700 hover:text-primary-700 transition-colors">Accessibility</Link></li>
              </ul>
            </div>
          </div>

          {/* Privacy Section */}
          <div>
            <p className="font-semibold text-ink-900 mb-2 text-sm">Privacy Options</p>
            <ul className="space-y-1.5">
              <li>
                <Link href="/privacy#california" className="text-sm text-ink-700 hover:text-primary-700 transition-colors">
                  California Privacy Rights
                </Link>
              </li>
              <li>
                <Link href="/privacy#gdpr" className="text-sm text-ink-700 hover:text-primary-700 transition-colors">
                  EU Privacy Rights
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  className="text-sm text-ink-700 hover:text-primary-700 text-left transition-colors"
                  onClick={() => {
                    if (typeof window !== 'undefined' && (window as unknown as { showCookiePreferences?: () => void }).showCookiePreferences) {
                      (window as unknown as { showCookiePreferences: () => void }).showCookiePreferences();
                    }
                  }}
                >
                  Cookie Preferences
                </button>
              </li>
              <li>
                <Link href="/do-not-sell" className="text-xs text-ink-600 hover:text-primary-700">
                  Do Not Sell My Info
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section - Simplified */}
        <div className="mt-4 pt-4 border-t border-ink-100">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <p className="text-xs text-ink-600">
              ⚾ MLB data: MLB Advanced Media • 🏈 NFL schedule: ESPN • 🌤️ Weather: Open-Meteo • ☀️ Sun: NREL Solar Position Algorithm
            </p>
            <p className="text-xs text-ink-600">
              Not affiliated with MLB, MiLB, or NFL. Calculations are estimates.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterModern;

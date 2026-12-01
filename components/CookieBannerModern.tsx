'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useEscapeKey } from '../src/hooks/useEscapeKey';
import Link from 'next/link';
import { ModernButton } from '../src/components/ModernButton';
import { useGlobalPrivacyControl } from '../hooks/useGlobalPrivacyControl';
import { cookieConsent } from '../utils/cookies';
import { useHapticFeedback } from '../src/hooks/useHapticFeedback';

interface CookiePreferences {
  necessary: boolean;
  performance: boolean;
  functional: boolean;
  timestamp: number;
}

const CookieBannerModern: React.FC = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [showGPCNotice, setShowGPCNotice] = useState(false);
  const [cookiesAvailable] = useState(true);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true,
    performance: false,
    functional: false,
    timestamp: Date.now()
  });

  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const closePreferences = useCallback((reopenBanner = false) => {
    setShowPreferences(false);
    if (reopenBanner) {
      setShowBanner(true);
    }
    const prev = previousFocusRef.current;
    previousFocusRef.current = null;
    if (prev && typeof prev.focus === 'function') {
      requestAnimationFrame(() => prev.focus());
    }
  }, []);

  const openPreferences = useCallback(() => {
    if (typeof document !== 'undefined') {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
    }
    setShowPreferences(true);
    setShowBanner(false);
  }, []);

  // Escape closes the preferences dialog and restores focus.
  useEscapeKey(showPreferences, () => closePreferences(false));

  // Focus trap inside preferences modal while open.
  useEffect(() => {
    if (!showPreferences || !dialogRef.current) return;
    const dialog = dialogRef.current;
    const focusables = () =>
      Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
    const items = focusables();
    if (items.length > 0) {
      items[0].focus();
    } else {
      dialog.focus();
    }

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const list = focusables();
      if (list.length === 0) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    dialog.addEventListener('keydown', handleTab);
    return () => dialog.removeEventListener('keydown', handleTab);
  }, [showPreferences]);

  const { isGPCEnabled, isGPCSupported } = useGlobalPrivacyControl();
  const haptic = useHapticFeedback();

  useEffect(() => {
    const checkForConsent = () => {
      try {
        const cookieValue = document.cookie
          .split('; ')
          .find(row => row.startsWith('cookie_consent='));

        if (cookieValue) {
          return JSON.parse(decodeURIComponent(cookieValue.split('=')[1]));
        }

        const localConsent = localStorage.getItem('cookie_consent');
        if (localConsent) {
          return JSON.parse(localConsent);
        }

        return null;
      } catch (e) {
        console.error('[CookieBanner] Error checking consent:', e);
        return null;
      }
    };

    const existingConsent = checkForConsent();
    const gpcApplied = localStorage.getItem('gpc_auto_applied') === 'true';

    if (typeof window !== 'undefined') {
      (window as unknown as { showCookiePreferences?: () => void }).showCookiePreferences = () => {
        openPreferences();
      };
    }

    if (isGPCEnabled && !gpcApplied && !existingConsent) {
      const gpcPreferences = {
        necessary: true,
        performance: false,
        functional: false,
        timestamp: Date.now()
      };

      const saved = cookieConsent.setConsent(gpcPreferences);
      if (saved) {
        cookieConsent.setConsentDate(new Date().toISOString());
        cookieConsent.setGPCHonored(true);
      }

      localStorage.setItem('cookie_consent', JSON.stringify(gpcPreferences));
      localStorage.setItem('cookie_consent_date', new Date().toISOString());
      localStorage.setItem('gpc_auto_applied', 'true');
      applyCookiePreferences(gpcPreferences);
      setPreferences(gpcPreferences);

      setShowGPCNotice(true);
      const timer = setTimeout(() => setShowGPCNotice(false), 5000);
      return () => clearTimeout(timer);
    } else if (!existingConsent) {
      let bannerShown = false;

      const showBannerDelayed = () => {
        if (!bannerShown) {
          bannerShown = true;
          setShowBanner(true);
        }
      };

      const timeoutId = setTimeout(showBannerDelayed, 3000);

      const handleScroll = () => {
        showBannerDelayed();
        window.removeEventListener('scroll', handleScroll);
        clearTimeout(timeoutId);
      };

      window.addEventListener('scroll', handleScroll, { passive: true });

      return () => {
        clearTimeout(timeoutId);
        window.removeEventListener('scroll', handleScroll);
      };
    } else {
      try {
        setPreferences(existingConsent);
        applyCookiePreferences(existingConsent);
      } catch (e) {
        console.error('Error loading preferences:', e);
        const timer = setTimeout(() => setShowBanner(true), 1000);
        return () => clearTimeout(timer);
      }
    }
    return undefined;
  }, [isGPCEnabled, openPreferences]);

  const applyCookiePreferences = (prefs: CookiePreferences) => {
    if (typeof window !== 'undefined' && (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag) {
      (window as unknown as { gtag: (...args: unknown[]) => void }).gtag('consent', 'update', {
        'analytics_storage': prefs.performance ? 'granted' : 'denied',
        'functionality_storage': prefs.functional ? 'granted' : 'denied',
        'security_storage': 'granted',
        'personalization_storage': 'denied',
        'ad_storage': 'denied',
        'ad_user_data': 'denied',
        'ad_personalization': 'denied'
      });
    }
  };

  const handleAcceptAll = () => {
    haptic.success();
    const newPreferences = {
      necessary: true,
      performance: true,
      functional: true,
      timestamp: Date.now()
    };

    const saved = cookieConsent.setConsent(newPreferences);
    if (saved) {
      cookieConsent.setConsentDate(new Date().toISOString());
    }

    localStorage.setItem('cookie_consent', JSON.stringify(newPreferences));
    localStorage.setItem('cookie_consent_date', new Date().toISOString());

    applyCookiePreferences(newPreferences);
    setPreferences(newPreferences);
    setShowBanner(false);
    closePreferences(false);
  };

  const handleRejectAll = () => {
    haptic.tap();
    const newPreferences = {
      necessary: true,
      performance: false,
      functional: false,
      timestamp: Date.now()
    };

    const saved = cookieConsent.setConsent(newPreferences);
    if (saved) {
      cookieConsent.setConsentDate(new Date().toISOString());
    }

    localStorage.setItem('cookie_consent', JSON.stringify(newPreferences));
    localStorage.setItem('cookie_consent_date', new Date().toISOString());

    applyCookiePreferences(newPreferences);
    setPreferences(newPreferences);
    setShowBanner(false);
    closePreferences(false);
  };

  const handleSavePreferences = () => {
    haptic.success();
    const saved = cookieConsent.setConsent(preferences);
    if (saved) {
      cookieConsent.setConsentDate(new Date().toISOString());
    }

    localStorage.setItem('cookie_consent', JSON.stringify(preferences));
    localStorage.setItem('cookie_consent_date', new Date().toISOString());

    applyCookiePreferences(preferences);
    setShowBanner(false);
    closePreferences(false);
  };

  if (showGPCNotice) {
    return (
      <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 max-w-sm w-[calc(100%-2rem)] sm:w-full animate-slide-up" role="status">
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-3 sm:p-4 shadow-lg backdrop-blur-sm">
          <div className="flex items-start gap-2 sm:gap-3">
            <span className="text-xl sm:text-2xl" aria-hidden="true">🛡️</span>
            <div>
              <p className="font-semibold text-green-900 mb-0.5 sm:mb-1 text-sm sm:text-base">Privacy Preserved</p>
              <p className="text-xs sm:text-sm text-green-800">
                We&apos;ve honored your Global Privacy Control signal.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!showBanner && !showPreferences) return null;

  return (
    <>
      {/* Main Banner */}
      {showBanner && !showPreferences && (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-2 sm:p-4 animate-slide-up" role="region" aria-label="Cookie consent">
          <div className="mx-auto max-w-7xl">
            <div className="bg-white/95 backdrop-blur-md border-2 border-ink-200 rounded-xl sm:rounded-2xl shadow-2xl p-3 sm:p-5">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-2.5 sm:gap-5">
                <div className="flex-1">
                  <p className="text-base sm:text-lg font-bold text-ink-900 mt-0 mb-1 hidden sm:flex items-center gap-2">
                    <span aria-hidden="true">🍪</span> We value your privacy
                  </p>
                  <p className="text-xs sm:text-sm text-ink-700 mb-0">
                    We use cookies to enhance your experience.{' '}
                    <Link href="/cookies" className="text-primary-700 hover:text-primary-800 underline">
                      Cookie Policy
                    </Link>
                  </p>
                </div>

                <div className="flex flex-row w-full lg:w-auto gap-2 sm:gap-3">
                  <ModernButton
                    type="button"
                    onClick={openPreferences}
                    variant="ghost"
                    size="sm"
                    className="flex-1 lg:flex-none text-xs sm:text-sm"
                  >
                    Manage
                  </ModernButton>
                  <ModernButton
                    type="button"
                    onClick={handleRejectAll}
                    variant="secondary"
                    size="sm"
                    className="flex-1 lg:flex-none text-xs sm:text-sm"
                  >
                    Reject
                  </ModernButton>
                  <ModernButton
                    type="button"
                    onClick={handleAcceptAll}
                    variant="primary"
                    size="sm"
                    className="flex-1 lg:flex-none text-xs sm:text-sm"
                  >
                    Accept
                  </ModernButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Preferences Modal */}
      {showPreferences && (
        <>
          <div
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
            onClick={() => closePreferences(false)}
            aria-hidden="true"
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cookie-prefs-title"
              tabIndex={-1}
              className="bg-white/95 backdrop-blur-md border-2 border-ink-200 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto pointer-events-auto"
            >
              <div className="p-6">
                <h2 id="cookie-prefs-title" className="text-2xl font-bold text-ink-900 mb-4 mt-0">
                  Cookie Preferences
                </h2>

                {!cookiesAvailable && (
                  <div className="mb-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                    <p className="text-sm text-amber-900">
                      ⚠️ Cookies appear to be disabled in your browser.
                      Your preferences will be saved locally but may not persist across sessions.
                    </p>
                  </div>
                )}

                {isGPCSupported && isGPCEnabled && (
                  <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-sm text-green-900">
                      ✓ Global Privacy Control detected. We&apos;re respecting your privacy signal.
                    </p>
                  </div>
                )}

                <div className="space-y-4">
                  {/* Necessary Cookies */}
                  <div className="p-4 bg-ink-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-ink-900 m-0">Necessary Cookies</h3>
                      <span className="text-sm text-ink-700 bg-ink-200 px-2 py-1 rounded font-medium">Always Active</span>
                    </div>
                    <p className="text-sm text-ink-700 mb-0">
                      Essential for the website to function properly. These cannot be disabled.
                    </p>
                  </div>

                  {/* Performance Cookies */}
                  <div className="p-4 bg-white border border-ink-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-ink-900 m-0">Performance Cookies</h3>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <span className="sr-only">Enable performance cookies</span>
                        <input
                          type="checkbox"
                          aria-label="Enable performance cookies"
                          checked={preferences.performance}
                          onChange={(e) => setPreferences({ ...preferences, performance: e.target.checked })}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-ink-200 peer-focus-visible:outline-none peer-focus-visible:ring-4 peer-focus-visible:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                      </label>
                    </div>
                    <p className="text-sm text-ink-700 mb-0">
                      Help us understand how visitors interact with our website.
                    </p>
                  </div>

                  {/* Functional Cookies */}
                  <div className="p-4 bg-white border border-ink-200 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-ink-900 m-0">Functional Cookies</h3>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <span className="sr-only">Enable functional cookies</span>
                        <input
                          type="checkbox"
                          aria-label="Enable functional cookies"
                          checked={preferences.functional}
                          onChange={(e) => setPreferences({ ...preferences, functional: e.target.checked })}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-ink-200 peer-focus-visible:outline-none peer-focus-visible:ring-4 peer-focus-visible:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                      </label>
                    </div>
                    <p className="text-sm text-ink-700 mb-0">
                      Enable enhanced functionality and personalization.
                    </p>
                  </div>
                </div>

                <div className="flex justify-end gap-3 mt-6 pt-6 border-t border-ink-200">
                  <ModernButton
                    type="button"
                    onClick={() => closePreferences(true)}
                    variant="ghost"
                    size="md"
                  >
                    Cancel
                  </ModernButton>
                  <ModernButton
                    type="button"
                    onClick={handleSavePreferences}
                    variant="primary"
                    size="md"
                  >
                    Save Preferences
                  </ModernButton>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default CookieBannerModern;

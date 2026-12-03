'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import type { UnifiedVenue } from '../src/data/unifiedVenues';
import { VENUE_COUNT, MLB_COUNT, NFL_COUNT, MILB_COUNT } from '../src/data/venueCount';
import { useHapticFeedback } from '../src/hooks/useHapticFeedback';
import {
  BaseballIcon,
  BookOpenIcon,
  BrandLogo,
  ChevronDownIcon,
  ChevronRightIcon,
  CompassIcon,
  FootballIcon,
  HelpCircleIcon,
  HomeIcon,
  MenuIcon,
  NewspaperIcon,
  SearchIcon,
  SettingsIcon,
  SparklesIcon,
  StadiumIcon,
  TargetIcon,
  XIcon,
} from '../src/components/Icons';
import './StickyTopNav.css';

interface SearchResult {
  id: string;
  name: string;
  team: string;
  league?: string;
}

const POPULAR_STADIUMS: SearchResult[] = [
  { id: 'yankees', name: 'Yankee Stadium', team: 'New York Yankees', league: 'MLB' },
  { id: 'dodgers', name: 'Dodger Stadium', team: 'Los Angeles Dodgers', league: 'MLB' },
  { id: 'cubs', name: 'Wrigley Field', team: 'Chicago Cubs', league: 'MLB' },
  { id: 'redsox', name: 'Fenway Park', team: 'Boston Red Sox', league: 'MLB' },
  { id: 'giants', name: 'Oracle Park', team: 'San Francisco Giants', league: 'MLB' },
  { id: 'braves', name: 'Truist Park', team: 'Atlanta Braves', league: 'MLB' },
  { id: 'astros', name: 'Daikin Park', team: 'Houston Astros', league: 'MLB' },
  { id: 'mets', name: 'Citi Field', team: 'New York Mets', league: 'MLB' },
];

const DESKTOP_LINKS = [
  { href: '/seats-shade-finder', label: 'Shade Finder', match: (p: string | null) => p === '/seats-shade-finder' },
  { href: '/league/mlb', label: 'MLB', match: (p: string | null) => p === '/league/mlb' },
  { href: '/league/nfl', label: 'NFL', match: (p: string | null) => p === '/league/nfl' },
  { href: '/league/milb', label: 'MiLB', match: (p: string | null) => p === '/league/milb' },
  { href: '/stadiums', label: 'All Stadiums', match: (p: string | null) => p === '/stadiums' },
  { href: '/guide', label: 'Guides', match: (p: string | null) => Boolean(p?.startsWith('/guide')) },
  { href: '/blog', label: 'Blog', match: (p: string | null) => Boolean(p?.startsWith('/blog')) },
];

export default function StickyTopNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMLBOpen, setIsMLBOpen] = useState(false);
  const [isNFLOpen, setIsNFLOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [activeResultIdx, setActiveResultIdx] = useState(-1);
  const [isScrolled, setIsScrolled] = useState(false);

  // Lazy-loaded on search focus or menu open so all 182 venues do not bloat the root first-load bundle.
  const [allVenues, setAllVenues] = useState<UnifiedVenue[] | null>(null);
  const venuesPromiseRef = useRef<Promise<UnifiedVenue[]> | null>(null);

  const pathname = usePathname();
  const router = useRouter();
  const searchRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasMenuOpenRef = useRef(false);
  const latestQueryRef = useRef('');
  const haptic = useHapticFeedback();

  const ensureVenuesLoaded = useCallback((): Promise<UnifiedVenue[]> => {
    if (!venuesPromiseRef.current) {
      venuesPromiseRef.current = import('../src/data/unifiedVenues').then((mod) => {
        setAllVenues(mod.ALL_UNIFIED_VENUES);
        return mod.ALL_UNIFIED_VENUES;
      });
    }
    return venuesPromiseRef.current;
  }, []);

  const mlbVenues = allVenues ? allVenues.filter((v) => v.league === 'MLB') : [];
  const nflVenues = allVenues ? allVenues.filter((v) => v.league === 'NFL') : [];

  const closeMobileMenu = useCallback(() => {
    setIsMenuOpen(false);
    setIsMLBOpen(false);
    setIsNFLOpen(false);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (mobileMenuRef.current && mobileMenuRef.current.contains(event.target as Node)) {
        return;
      }
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchResults(false);
        setActiveResultIdx(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    closeMobileMenu();
    setShowSearchResults(false);
    setActiveResultIdx(-1);
  }, [pathname, closeMobileMenu]);

  // Keep closed drawer inert so none of its 20+ hidden links leak into the Tab order.
  useEffect(() => {
    const el = mobileMenuRef.current as (HTMLDivElement & { inert?: boolean }) | null;
    if (el) {
      el.inert = !isMenuOpen;
    }
  }, [isMenuOpen]);

  // Lock page scroll without `position: fixed` (which snaps scrollY back to 0),
  // trap focus inside open drawer, handle Escape, and restore focus on close.
  useEffect(() => {
    if (isMenuOpen) {
      wasMenuOpenRef.current = true;
      ensureVenuesLoaded();
      document.body.classList.add('sticky-nav-menu-open');
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => {
        closeButtonRef.current?.focus();
      });

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          closeMobileMenu();
          return;
        }
        if (e.key === 'Tab' && mobileMenuRef.current) {
          const focusables = Array.from(
            mobileMenuRef.current.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
            ),
          ).filter((node) => node.offsetParent !== null);
          if (focusables.length === 0) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      };

      document.addEventListener('keydown', handleKeyDown);
      return () => {
        document.removeEventListener('keydown', handleKeyDown);
        document.body.classList.remove('sticky-nav-menu-open');
        document.body.style.overflow = '';
      };
    }

    document.body.classList.remove('sticky-nav-menu-open');
    document.body.style.overflow = '';
    if (wasMenuOpenRef.current) {
      wasMenuOpenRef.current = false;
      hamburgerRef.current?.focus();
    }
    return undefined;
  }, [isMenuOpen, closeMobileMenu, ensureVenuesLoaded]);

  const filterVenues = useCallback((query: string, list: UnifiedVenue[]): SearchResult[] => {
    const lowerQuery = query.trim().toLowerCase();
    if (!lowerQuery) return [];
    return list
      .filter(
        (venue) =>
          venue.name.toLowerCase().includes(lowerQuery) ||
          venue.team.toLowerCase().includes(lowerQuery) ||
          venue.city.toLowerCase().includes(lowerQuery),
      )
      .slice(0, 8)
      .map((venue) => ({
        id: venue.id,
        name: venue.name,
        team: venue.team,
        league: venue.league,
      }));
  }, []);

  const handleSearch = (query: string) => {
    latestQueryRef.current = query;
    setSearchQuery(query);
    setActiveResultIdx(-1);

    if (query.trim() === '') {
      setSearchResults([]);
      setShowSearchResults(false);
      return;
    }

    if (allVenues) {
      setSearchResults(filterVenues(query, allVenues));
      setShowSearchResults(true);
    } else {
      setShowSearchResults(true);
      ensureVenuesLoaded().then((loaded) => {
        if (latestQueryRef.current !== query) return;
        setSearchResults(filterVenues(query, loaded));
      });
    }
  };

  const navigateToResult = (venue: SearchResult) => {
    setShowSearchResults(false);
    setActiveResultIdx(-1);
    closeMobileMenu();
    router.push(`/stadium/${venue.id}`);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target = activeResultIdx >= 0 ? searchResults[activeResultIdx] : searchResults[0];
    if (target) {
      navigateToResult(target);
    }
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showSearchResults) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      setShowSearchResults(false);
      setActiveResultIdx(-1);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveResultIdx((idx) => (searchResults.length ? (idx + 1) % searchResults.length : -1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveResultIdx((idx) =>
        searchResults.length ? (idx <= 0 ? searchResults.length - 1 : idx - 1) : -1,
      );
    }
  };

  return (
    <>
      <nav
        id="main-navigation"
        className={`sticky-top-nav ${isScrolled ? 'scrolled' : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="nav-container">
          <div className="nav-content">
            <Link href="/" className="nav-logo">
              <BrandLogo variant="light" size="sm" />
            </Link>

            <ul className="desktop-nav-links">
              {DESKTOP_LINKS.map((item) => {
                const isActive = item.match(pathname);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`desktop-nav-link ${isActive ? 'active' : ''}`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="nav-right">
              <div className="nav-search" ref={searchRef}>
                <form onSubmit={handleSearchSubmit} role="search" aria-label="Header stadium search">
                  <input
                    type="search"
                    placeholder="Search stadiums, teams..."
                    value={searchQuery}
                    onChange={(e) => handleSearch(e.target.value)}
                    onFocus={() => {
                      ensureVenuesLoaded();
                      if (searchQuery.trim()) setShowSearchResults(true);
                    }}
                    onKeyDown={handleSearchKeyDown}
                    className="search-input"
                    aria-label="Search stadiums"
                    role="combobox"
                    aria-autocomplete="list"
                    aria-expanded={showSearchResults && searchResults.length > 0}
                    aria-controls={showSearchResults && searchResults.length > 0 ? 'nav-search-listbox' : undefined}
                    aria-activedescendant={
                      showSearchResults && activeResultIdx >= 0 && searchResults[activeResultIdx]
                        ? `nav-search-opt-${searchResults[activeResultIdx].id}`
                        : undefined
                    }
                  />
                  <button
                    type="submit"
                    className="search-button"
                    aria-label="Search"
                    title="Search"
                  >
                    <SearchIcon size={17} />
                  </button>
                </form>

                {showSearchResults && searchResults.length > 0 && (
                  <div id="nav-search-listbox" className="search-results" role="listbox" aria-label="Stadium search results">
                    {searchResults.map((result, idx) => (
                      <Link
                        key={result.id}
                        id={`nav-search-opt-${result.id}`}
                        href={`/stadium/${result.id}`}
                        role="option"
                        aria-selected={idx === activeResultIdx}
                        className={`search-result-item ${idx === activeResultIdx ? 'highlighted' : ''}`}
                        onClick={() => {
                          haptic.tap();
                          setShowSearchResults(false);
                        }}
                      >
                        <div className="result-header">
                          <span className="result-name">{result.name}</span>
                          <span className={`league-badge league-${result.league?.toLowerCase()}`}>
                            {result.league}
                          </span>
                        </div>
                        <span className="result-team">{result.team}</span>
                      </Link>
                    ))}
                  </div>
                )}

                {showSearchResults && searchResults.length === 0 && (
                  <div className="search-results">
                    <div className="search-no-results" role="status">
                      {allVenues ? `No stadiums matching "${searchQuery.trim()}"` : 'Loading stadiums…'}
                    </div>
                  </div>
                )}
              </div>

              <button
                ref={hamburgerRef}
                type="button"
                className={`hamburger-menu ${isMenuOpen ? 'is-hidden' : ''}`}
                onClick={() => {
                  haptic.tap();
                  setIsMenuOpen((prev) => !prev);
                }}
                aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMenuOpen}
                aria-controls="site-nav-drawer"
              >
                <MenuIcon size={22} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div
        id="site-nav-drawer"
        className={`sticky-nav-mobile-menu ${isMenuOpen ? 'open' : ''}`}
        ref={mobileMenuRef}
        role="dialog"
        aria-modal={isMenuOpen ? 'true' : undefined}
        aria-label="Site navigation menu"
        aria-hidden={!isMenuOpen}
      >
        <div className="mobile-drawer-header">
          <Link href="/" className="mobile-drawer-brand" onClick={closeMobileMenu}>
            <BrandLogo variant="light" size="sm" />
          </Link>
          <button
            ref={closeButtonRef}
            type="button"
            className="mobile-menu-close"
            onClick={closeMobileMenu}
            aria-label="Close menu"
            title="Close menu"
          >
            <XIcon size={20} />
          </button>
        </div>

        <div className="mobile-menu-content">
          <div className="mobile-nav-links">
            <div className="mobile-nav-section">
              <p className="mobile-section-title">
                <span className="section-icon" aria-hidden="true">
                  <SearchIcon size={15} />
                </span>
                Search All Stadiums
              </p>

              <div className="mobile-search">
                <form onSubmit={handleSearchSubmit} role="search" aria-label="Menu stadium search">
                  <input
                    type="search"
                    placeholder={`Search ${VENUE_COUNT} stadiums, teams, cities...`}
                    value={searchQuery}
                    onChange={(e) => handleSearch(e.target.value)}
                    onFocus={() => ensureVenuesLoaded()}
                    className="mobile-search-input"
                    aria-label="Search stadiums"
                  />
                </form>
                {isMenuOpen && searchQuery.trim() !== '' && (
                  <div className="mobile-search-results">
                    {searchResults.length > 0 ? (
                      <>
                        {searchResults.slice(0, 5).map((result) => (
                          <Link
                            key={result.id}
                            href={`/stadium/${result.id}`}
                            className="mobile-search-result"
                            onClick={closeMobileMenu}
                          >
                            <div className="result-header">
                              <span className="mobile-search-result-name">{result.name}</span>
                              {result.league && (
                                <span className={`league-badge league-${result.league.toLowerCase()}`}>
                                  {result.league}
                                </span>
                              )}
                            </div>
                            <span className="team-label">{result.team}</span>
                          </Link>
                        ))}
                        {searchResults.length > 5 && (
                          <div className="search-more">+{searchResults.length - 5} more results</div>
                        )}
                      </>
                    ) : (
                      <div className="search-no-results" role="status">
                        {allVenues ? `No stadiums matching "${searchQuery.trim()}"` : 'Loading stadiums…'}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="mobile-league-dropdown">
                <button
                  type="button"
                  className="mobile-league-toggle"
                  onClick={() => {
                    ensureVenuesLoaded();
                    setIsMLBOpen((prev) => !prev);
                  }}
                  aria-expanded={isMLBOpen}
                  aria-label="Toggle MLB stadiums menu"
                  aria-controls="mlb-venues-menu"
                >
                  <span className="mobile-league-toggle-label">
                    <BaseballIcon size={18} className="mobile-nav-svg" />
                    <span>MLB Ballparks</span>
                    <span className="mobile-league-count">{MLB_COUNT}</span>
                  </span>
                  <ChevronDownIcon size={16} className="toggle-arrow" />
                </button>
                {isMLBOpen && (
                  <div id="mlb-venues-menu" className="mobile-venues-menu" role="region" aria-label="MLB stadiums list">
                    <Link href="/league/mlb" className="mobile-venue-link mobile-venue-all" onClick={closeMobileMenu}>
                      Browse all {MLB_COUNT} MLB ballparks →
                    </Link>
                    {mlbVenues.map((venue) => (
                      <Link
                        key={venue.id}
                        href={`/stadium/${venue.id}`}
                        className="mobile-venue-link"
                        onClick={closeMobileMenu}
                      >
                        <span className="venue-name-text">{venue.name}</span>
                        <span className="venue-team">{venue.team}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="mobile-league-dropdown">
                <button
                  type="button"
                  className="mobile-league-toggle"
                  onClick={() => {
                    ensureVenuesLoaded();
                    setIsNFLOpen((prev) => !prev);
                  }}
                  aria-expanded={isNFLOpen}
                  aria-label="Toggle NFL venues menu"
                  aria-controls="nfl-venues-menu"
                >
                  <span className="mobile-league-toggle-label">
                    <FootballIcon size={18} className="mobile-nav-svg" />
                    <span>NFL Stadiums</span>
                    <span className="mobile-league-count">{NFL_COUNT}</span>
                  </span>
                  <ChevronDownIcon size={16} className="toggle-arrow" />
                </button>
                {isNFLOpen && (
                  <div id="nfl-venues-menu" className="mobile-venues-menu" role="region" aria-label="NFL venues list">
                    <Link href="/league/nfl" className="mobile-venue-link mobile-venue-all" onClick={closeMobileMenu}>
                      Browse all {NFL_COUNT} NFL stadiums →
                    </Link>
                    {nflVenues.map((venue) => (
                      <Link
                        key={venue.id}
                        href={`/stadium/${venue.id}`}
                        className="mobile-venue-link"
                        onClick={closeMobileMenu}
                      >
                        <span className="venue-name-text">{venue.name}</span>
                        <span className="venue-team">{venue.team}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/league/milb"
                className="mobile-league-browse"
                onClick={closeMobileMenu}
              >
                <span className="browse-label">
                  <StadiumIcon size={18} className="mobile-nav-svg" />
                  MiLB Parks
                </span>
                <span className="browse-meta">
                  <span className="browse-count">{MILB_COUNT} parks</span>
                  <ChevronRightIcon size={16} className="browse-arrow" />
                </span>
              </Link>
            </div>

            <div className="mobile-nav-section">
              <p className="mobile-section-title">
                <span className="section-icon" aria-hidden="true">
                  <CompassIcon size={15} />
                </span>
                Navigate
              </p>

              <Link
                href="/"
                className={`nav-link-primary ${pathname === '/' ? 'active' : ''}`}
                onClick={closeMobileMenu}
                aria-current={pathname === '/' ? 'page' : undefined}
              >
                <HomeIcon size={18} className="mobile-nav-svg" />
                <span>Home</span>
              </Link>

              <Link
                href="/seats-shade-finder"
                className={`nav-link-primary ${pathname === '/seats-shade-finder' ? 'active' : ''}`}
                onClick={closeMobileMenu}
                aria-current={pathname === '/seats-shade-finder' ? 'page' : undefined}
              >
                <TargetIcon size={18} className="mobile-nav-svg" />
                <span>Full Shade Finder (NFL &amp; MiLB)</span>
              </Link>

              <Link
                href="/#shade-finder"
                className="nav-link-primary"
                onClick={closeMobileMenu}
              >
                <BaseballIcon size={18} className="mobile-nav-svg" />
                <span>MLB Seat Shade Map</span>
              </Link>

              <Link
                href="/stadiums"
                className={`nav-link-primary ${pathname === '/stadiums' ? 'active' : ''}`}
                onClick={closeMobileMenu}
                aria-current={pathname === '/stadiums' ? 'page' : undefined}
              >
                <StadiumIcon size={18} className="mobile-nav-svg" />
                <span>All Stadiums</span>
              </Link>

              <Link
                href="/guide"
                className={`nav-link-primary ${pathname?.startsWith('/guide') ? 'active' : ''}`}
                onClick={closeMobileMenu}
                aria-current={pathname?.startsWith('/guide') ? 'page' : undefined}
              >
                <BookOpenIcon size={18} className="mobile-nav-svg" />
                <span>Shade Guides</span>
              </Link>

              <Link
                href="/blog"
                className={`nav-link-primary ${pathname?.startsWith('/blog') ? 'active' : ''}`}
                onClick={closeMobileMenu}
                aria-current={pathname?.startsWith('/blog') ? 'page' : undefined}
              >
                <NewspaperIcon size={18} className="mobile-nav-svg" />
                <span>Blog</span>
              </Link>

              <Link
                href="/how-it-works"
                className={`nav-link-secondary ${pathname === '/how-it-works' ? 'active' : ''}`}
                onClick={closeMobileMenu}
                aria-current={pathname === '/how-it-works' ? 'page' : undefined}
              >
                <SettingsIcon size={18} className="mobile-nav-svg" />
                <span>How It Works</span>
              </Link>

              <Link
                href="/faq"
                className={`nav-link-secondary ${pathname === '/faq' ? 'active' : ''}`}
                onClick={closeMobileMenu}
                aria-current={pathname === '/faq' ? 'page' : undefined}
              >
                <HelpCircleIcon size={18} className="mobile-nav-svg" />
                <span>FAQs</span>
              </Link>
            </div>

            <div className="mobile-nav-section mobile-section-popular">
              <p className="mobile-section-title">
                <span className="section-icon" aria-hidden="true">
                  <SparklesIcon size={15} />
                </span>
                Popular Stadiums
              </p>
              <div className="popular-stadiums-grid">
                {POPULAR_STADIUMS.map((stadium) => (
                  <Link
                    key={stadium.id}
                    href={`/stadium/${stadium.id}`}
                    className="popular-stadium-card"
                    onClick={() => {
                      haptic.tap();
                      closeMobileMenu();
                    }}
                  >
                    <span className="stadium-venue-title">{stadium.name}</span>
                    <span className="stadium-team-sub">{stadium.team}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="sticky-nav-mobile-overlay" onClick={closeMobileMenu} aria-hidden="true" />
      )}
    </>
  );
}

'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { VENUE_COUNT, MLB_COUNT, MILB_COUNT, NFL_COUNT } from '../src/data/venueCount';
import type { UnifiedVenue } from '../src/data/unifiedVenues';
import { compassPoint } from '../src/utils/compass';
import { HOMEPAGE_FAQS } from './homepageFaqs';
import type { FinderPark } from '../src/components/ShadeFinder/ShadeFinder';
import {
  ArrowRightIcon,
  BaseballIcon,
  ChevronDownIcon,
  ClockIcon,
  CompassIcon,
  FootballIcon,
  RoofFixedIcon,
  RoofOpenIcon,
  RoofRetractableIcon,
  SearchIcon,
  StadiumIcon,
  SunIcon,
  XIcon,
} from '../src/components/Icons';
import styles from './HomePage.module.css';

// Below-the-fold, non-critical: defer so it never competes with initial paint.
const PWAInstallPrompt = dynamic(() => import('../components/PWAInstallPrompt'), {
  ssr: false,
});

// Loaded on demand only after the visitor chooses an MLB ballpark inline,
// keeping the heavy MLB lidar/bowl-map JS and CSS off the initial `/` payload.
const ShadeFinder = dynamic(
  () => import('../src/components/ShadeFinder/ShadeFinder'),
  {
    ssr: false,
    loading: () => (
      <div
        className={styles.workspaceLoading}
        role="status"
        aria-live="polite"
        aria-label="Loading shade map"
        aria-busy="true"
      />
    ),
  },
);

export type HomeLeague = 'MLB' | 'NFL' | 'MiLB';

export interface FeaturedStadiumCard {
  id: string;
  name: string;
  team: string;
  city: string;
  state: string;
  league: HomeLeague;
  roof: 'open' | 'retractable' | 'fixed';
  orientation: number;
  takeaway: string;
}

interface PickerVenue {
  id: string;
  name: string;
  team: string;
  city?: string;
  state?: string;
  league: HomeLeague;
  roof: 'open' | 'retractable' | 'fixed';
}

interface PopularChip {
  id: string;
  label: string;
  league: 'MLB' | 'NFL';
}

const POPULAR_CHIPS: PopularChip[] = [
  { id: 'yankees', label: 'Yankee Stadium', league: 'MLB' },
  { id: 'dodgers', label: 'Dodger Stadium', league: 'MLB' },
  { id: 'cubs', label: 'Wrigley Field', league: 'MLB' },
  { id: 'redsox', label: 'Fenway Park', league: 'MLB' },
  { id: 'metlife-stadium-giants', label: 'MetLife Stadium', league: 'NFL' },
  { id: 'lambeau-field', label: 'Lambeau Field', league: 'NFL' },
];

const DEFAULT_FEATURED_VENUES: FeaturedStadiumCard[] = [
  {
    id: 'yankees',
    name: 'Yankee Stadium',
    team: 'New York Yankees',
    city: 'New York',
    state: 'NY',
    league: 'MLB',
    roof: 'open',
    orientation: 75,
    takeaway: 'First-base stands and back rows beneath the upper deck shade earliest during afternoon games.',
  },
  {
    id: 'dodgers',
    name: 'Dodger Stadium',
    team: 'Los Angeles Dodgers',
    city: 'Los Angeles',
    state: 'CA',
    league: 'MLB',
    roof: 'open',
    orientation: 27,
    takeaway: 'Third-base loge sections and Top Deck overhangs escape afternoon sun well before right field.',
  },
  {
    id: 'cubs',
    name: 'Wrigley Field',
    team: 'Chicago Cubs',
    city: 'Chicago',
    state: 'IL',
    league: 'MLB',
    roof: 'open',
    orientation: 38,
    takeaway: 'Terrace rows tucked beneath the upper deck stay covered while left-field bleachers see late sun.',
  },
  {
    id: 'astros',
    name: 'Daikin Park',
    team: 'Houston Astros',
    city: 'Houston',
    state: 'TX',
    league: 'MLB',
    roof: 'retractable',
    orientation: 345,
    takeaway: 'Retractable roof closes on hot Houston afternoons; when open, third-base decks shade first.',
  },
  {
    id: 'metlife-stadium-giants',
    name: 'MetLife Stadium',
    team: 'New York Giants / Jets',
    city: 'East Rutherford',
    state: 'NJ',
    league: 'NFL',
    roof: 'open',
    orientation: 346,
    takeaway: 'West sideline receives earlier shade for 1:00 PM and 4:25 PM kickoffs as the sun swings southwest.',
  },
  {
    id: 'lambeau-field',
    name: 'Lambeau Field',
    team: 'Green Bay Packers',
    city: 'Green Bay',
    state: 'WI',
    league: 'NFL',
    roof: 'open',
    orientation: 0,
    takeaway: 'North-south field axis puts the west sideline in shade first as afternoon sun angles across the bowl.',
  },
];

const ROOF_LABEL: Record<'open' | 'retractable' | 'fixed', string> = {
  open: 'Open Air',
  retractable: 'Retractable Roof',
  fixed: 'Fixed Roof',
};

function RoofChipIcon({ roof, size = 14 }: { roof: 'open' | 'retractable' | 'fixed'; size?: number }) {
  if (roof === 'retractable') return <RoofRetractableIcon size={size} />;
  if (roof === 'fixed') return <RoofFixedIcon size={size} />;
  return <RoofOpenIcon size={size} />;
}

interface HomePageProps {
  parks: FinderPark[];
  featuredVenues?: FeaturedStadiumCard[];
}

export default function HomePage({ parks, featuredVenues = DEFAULT_FEATURED_VENUES }: HomePageProps) {
  const router = useRouter();
  const [activeLeague, setActiveLeague] = useState<HomeLeague>('MLB');
  const [query, setQuery] = useState('');
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState(-1);
  const [selectedMlbId, setSelectedMlbId] = useState<string>('');

  // Lazy-loaded on search focus or NFL/MiLB tab selection so the root bundle stays lean.
  const [allVenues, setAllVenues] = useState<UnifiedVenue[] | null>(null);
  const venuesPromiseRef = useRef<Promise<UnifiedVenue[]> | null>(null);
  const pickerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const workspaceRef = useRef<HTMLDivElement>(null);

  const ensureVenuesLoaded = useCallback((): Promise<UnifiedVenue[]> => {
    if (!venuesPromiseRef.current) {
      venuesPromiseRef.current = import('../src/data/unifiedVenues').then((mod) => {
        setAllVenues(mod.ALL_UNIFIED_VENUES);
        return mod.ALL_UNIFIED_VENUES;
      });
    }
    return venuesPromiseRef.current;
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target as Node)) {
        setIsPickerOpen(false);
        setHighlightedIdx(-1);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Build PickerVenue pool: full 182 venues once loaded, or the 30 MLB parks synchronously on initial paint.
  const venuePool = useMemo<PickerVenue[]>(() => {
    if (allVenues) {
      return allVenues.map((v) => ({
        id: v.id,
        name: v.name,
        team: v.team,
        city: v.city,
        state: v.state,
        league: v.league,
        roof: v.roof ?? 'open',
      }));
    }
    return parks.map((p) => ({
      id: p.id,
      name: p.name,
      team: p.team,
      league: 'MLB' as const,
      roof: p.roof,
    }));
  }, [allVenues, parks]);

  // When searching, search all 182 venues (active league matches first); when empty, browse active league A–Z.
  const pickerOptions = useMemo<PickerVenue[]>(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return venuePool
        .filter((v) => v.league === activeLeague)
        .sort((a, b) => a.name.localeCompare(b.name));
    }

    const matches = venuePool.filter((v) => {
      const hay = `${v.name} ${v.team} ${v.city ?? ''} ${v.state ?? ''} ${v.league}`.toLowerCase();
      return hay.includes(trimmed);
    });

    matches.sort((a, b) => {
      const aActive = a.league === activeLeague ? 0 : 1;
      const bActive = b.league === activeLeague ? 0 : 1;
      if (aActive !== bActive) return aActive - bActive;
      return a.name.localeCompare(b.name);
    });

    return matches.slice(0, 14);
  }, [venuePool, query, activeLeague]);

  const selectedMlbPark = useMemo(
    () => parks.find((p) => p.id === selectedMlbId) ?? null,
    [parks, selectedMlbId],
  );

  const resetHomeUrlIfMutated = useCallback(() => {
    if (typeof window !== 'undefined' && (window.location.pathname !== '/' || window.location.search !== '')) {
      window.history.replaceState(window.history.state, '', '/');
    }
  }, []);

  const selectMlbPark = useCallback(
    (parkId: string) => {
      resetHomeUrlIfMutated();
      setActiveLeague('MLB');
      setSelectedMlbId(parkId);
      setIsPickerOpen(false);
      setHighlightedIdx(-1);
      setQuery('');
      requestAnimationFrame(() => {
        if (workspaceRef.current && typeof workspaceRef.current.scrollIntoView === 'function') {
          workspaceRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    },
    [resetHomeUrlIfMutated],
  );

  const clearMlbPark = useCallback(() => {
    resetHomeUrlIfMutated();
    setSelectedMlbId('');
  }, [resetHomeUrlIfMutated]);

  const handleSelectVenue = useCallback(
    (venue: PickerVenue) => {
      if (venue.league === 'MLB') {
        selectMlbPark(venue.id);
        return;
      }
      setIsPickerOpen(false);
      setHighlightedIdx(-1);
      router.push(`/stadium/${venue.id}`);
    },
    [router, selectMlbPark],
  );

  const handleLeagueChange = (league: HomeLeague) => {
    setActiveLeague(league);
    setHighlightedIdx(-1);
    if (league !== 'MLB') {
      ensureVenuesLoaded();
      setIsPickerOpen(true);
    }
  };

  const handlePickerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target = highlightedIdx >= 0 ? pickerOptions[highlightedIdx] : pickerOptions[0];
    if (target) {
      handleSelectVenue(target);
    }
  };

  const handlePickerKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      setIsPickerOpen(false);
      setHighlightedIdx(-1);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isPickerOpen) {
        ensureVenuesLoaded();
        setIsPickerOpen(true);
      }
      setHighlightedIdx((idx) => (pickerOptions.length ? (idx + 1) % pickerOptions.length : -1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isPickerOpen) {
        ensureVenuesLoaded();
        setIsPickerOpen(true);
      }
      setHighlightedIdx((idx) =>
        pickerOptions.length ? (idx <= 0 ? pickerOptions.length - 1 : idx - 1) : -1,
      );
    }
  };

  const placeholderText =
    activeLeague === 'MLB'
      ? `Search ${MLB_COUNT} MLB ballparks or any of ${VENUE_COUNT} venues...`
      : activeLeague === 'NFL'
        ? `Search ${NFL_COUNT} NFL stadiums, teams, or cities...`
        : `Search ${MILB_COUNT} MiLB ballparks, teams, or cities...`;

  const showListbox = isPickerOpen && pickerOptions.length > 0;
  const showEmptyDropdown = isPickerOpen && pickerOptions.length === 0;

  return (
    <div className={styles.home}>
        {/* Atmospheric Sunlit Stadium-Sky Hero */}
        <section className={styles.hero} aria-labelledby="home-hero-heading">
          {/* Subtle architectural stadium bowl & azimuth compass watermark */}
          <svg
            className={styles.heroWatermark}
            viewBox="0 0 900 420"
            fill="none"
            aria-hidden="true"
            focusable="false"
          >
            {/* Outer amphitheater bowl arcs */}
            <circle cx="450" cy="420" r="380" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="4 8" />
            <circle cx="450" cy="420" r="320" stroke="#FFFFFF" strokeWidth="1.25" />
            <circle cx="450" cy="420" r="255" stroke="#FFFFFF" strokeWidth="1" />
            <circle cx="450" cy="420" r="190" stroke="#FFFFFF" strokeWidth="0.9" strokeDasharray="2 6" />
            {/* Infield diamond silhouette */}
            <path d="M450 265 L525 340 L450 415 L375 340 Z" stroke="#FFFFFF" strokeWidth="1.1" />
            {/* Radial azimuth ticks every 15 degrees across upper hemisphere */}
            {[-75, -60, -45, -30, -15, 0, 15, 30, 45, 60, 75].map((deg) => {
              const rad = ((deg - 90) * Math.PI) / 180;
              const x1 = 450 + Math.cos(rad) * 320;
              const y1 = 420 + Math.sin(rad) * 320;
              const x2 = 450 + Math.cos(rad) * 342;
              const y2 = 420 + Math.sin(rad) * 342;
              return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#FFFFFF" strokeWidth="1.2" />;
            })}
            {/* Upper-right solar azimuth arc & disc */}
            <circle cx="760" cy="84" r="36" stroke="#F59E0B" strokeWidth="1.2" strokeDasharray="3 5" />
            <circle cx="760" cy="84" r="14" stroke="#F59E0B" strokeWidth="1.5" />
            <line x1="734" y1="108" x2="540" y2="288" stroke="#F59E0B" strokeWidth="1" strokeDasharray="5 7" />
          </svg>

          <div className={styles.heroInner}>
            <div className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span>NREL Solar Math · USGS Lidar Geometry · {VENUE_COUNT} Venues</span>
            </div>

            <h1 id="home-hero-heading" className={styles.headline}>
              Will your seats be in the shade?
            </h1>

            <p className={styles.subheadline}>
              Pick your ballpark or stadium to see which sections sit in sun or shade, from first pitch to the final out.
            </p>
          </div>
        </section>

        {/* Elevated Unified "Find Your Game" Command Card */}
        <section id="shade-finder" className={styles.commandSection} aria-label="Find shaded seats">
          <div className={styles.commandCard}>
            <div className={styles.commandTop}>
              <span className={styles.commandEyebrow}>Find Your Game</span>
              <span className={styles.commandHint}>
                {activeLeague === 'MLB'
                  ? 'Pick an MLB ballpark to open its inning-by-inning shade map below'
                  : activeLeague === 'NFL'
                    ? 'Pick an NFL stadium to open its kickoff sun & sideline shade guide'
                    : 'Pick an MiLB park to open its first-pitch sun & shade guide'}
              </span>
            </div>

            {/* League Segmented Switcher */}
            <div className={styles.leagueSegments} role="group" aria-label="Filter venues by league">
              <button
                type="button"
                className={`${styles.leagueSegBtn} ${activeLeague === 'MLB' ? styles.leagueSegBtnActive : ''}`}
                aria-pressed={activeLeague === 'MLB'}
                onClick={() => handleLeagueChange('MLB')}
              >
                <BaseballIcon size={16} className={styles.leagueSegIcon} />
                <span className={styles.leagueSegName}>MLB Ballparks</span>
                <span className={styles.leagueSegCount}>{MLB_COUNT}</span>
              </button>

              <button
                type="button"
                className={`${styles.leagueSegBtn} ${activeLeague === 'NFL' ? styles.leagueSegBtnActive : ''}`}
                aria-pressed={activeLeague === 'NFL'}
                onClick={() => handleLeagueChange('NFL')}
              >
                <FootballIcon size={16} className={styles.leagueSegIcon} />
                <span className={styles.leagueSegName}>NFL Stadiums</span>
                <span className={styles.leagueSegCount}>{NFL_COUNT}</span>
              </button>

              <button
                type="button"
                className={`${styles.leagueSegBtn} ${activeLeague === 'MiLB' ? styles.leagueSegBtnActive : ''}`}
                aria-pressed={activeLeague === 'MiLB'}
                onClick={() => handleLeagueChange('MiLB')}
              >
                <StadiumIcon size={16} className={styles.leagueSegIcon} />
                <span className={styles.leagueSegName}>MiLB Parks</span>
                <span className={styles.leagueSegCount}>{MILB_COUNT}</span>
              </button>
            </div>

            {/* Instant Searchable Venue Picker */}
            <div className={styles.pickerWrap} ref={pickerRef}>
              <form
                className={styles.pickerForm}
                onSubmit={handlePickerSubmit}
                role="search"
                aria-label="Homepage stadium finder"
              >
                <span className={styles.pickerLeadIcon} aria-hidden="true">
                  <SearchIcon size={18} />
                </span>
                <input
                  ref={inputRef}
                  type="search"
                  className={styles.pickerInput}
                  placeholder={placeholderText}
                  value={query}
                  onFocus={() => {
                    ensureVenuesLoaded();
                    setIsPickerOpen(true);
                  }}
                  onChange={(e) => {
                    ensureVenuesLoaded();
                    setQuery(e.target.value);
                    setIsPickerOpen(true);
                    setHighlightedIdx(-1);
                  }}
                  onKeyDown={handlePickerKeyDown}
                  aria-label="Search or choose a stadium"
                  role="combobox"
                  aria-autocomplete="list"
                  aria-expanded={showListbox}
                  aria-controls={showListbox ? 'home-venue-listbox' : undefined}
                  aria-activedescendant={
                    showListbox && highlightedIdx >= 0 && pickerOptions[highlightedIdx]
                      ? `home-venue-opt-${pickerOptions[highlightedIdx].id}`
                      : undefined
                  }
                />
                {query && (
                  <button
                    type="button"
                    className={styles.pickerClearBtn}
                    aria-label="Clear stadium search"
                    onClick={() => {
                      setQuery('');
                      setHighlightedIdx(-1);
                      inputRef.current?.focus();
                    }}
                  >
                    <XIcon size={15} />
                  </button>
                )}
                <button
                  type="button"
                  className={styles.pickerToggleBtn}
                  aria-label={isPickerOpen ? 'Hide stadium list' : 'Browse stadium list'}
                  aria-expanded={isPickerOpen}
                  onClick={() => {
                    ensureVenuesLoaded();
                    setIsPickerOpen((open) => !open);
                    if (!isPickerOpen) {
                      inputRef.current?.focus();
                    }
                  }}
                >
                  <ChevronDownIcon
                    size={18}
                    className={`${styles.pickerChevron} ${isPickerOpen ? styles.pickerChevronOpen : ''}`}
                  />
                </button>
              </form>

              {showListbox && (
                <div className={styles.pickerDropdown}>
                  <div className={styles.pickerDropdownHeader} aria-hidden="true">
                    <span>
                      {query.trim()
                        ? `Matches across all ${VENUE_COUNT} venues`
                        : `${activeLeague} venues (${pickerOptions.length})`}
                    </span>
                    <span className={styles.pickerDropdownMeta}>
                      {activeLeague === 'MLB' && !query.trim() ? 'Opens map below' : 'Enter or click to open'}
                    </span>
                  </div>
                  <div
                    id="home-venue-listbox"
                    className={styles.pickerOptionsList}
                    role="listbox"
                    aria-label="Matching venues"
                  >
                    {pickerOptions.map((venue, idx) => (
                      <button
                        key={venue.id}
                        id={`home-venue-opt-${venue.id}`}
                        type="button"
                        role="option"
                        aria-selected={idx === highlightedIdx}
                        className={`${styles.pickerOption} ${idx === highlightedIdx ? styles.pickerOptionActive : ''}`}
                        onClick={() => handleSelectVenue(venue)}
                      >
                        <div className={styles.pickerOptionMain}>
                          <span className={styles.pickerOptionName}>{venue.name}</span>
                          <span className={styles.pickerOptionSub}>
                            {venue.team}
                            {venue.city && venue.state ? ` · ${venue.city}, ${venue.state}` : ''}
                          </span>
                        </div>
                        <div className={styles.pickerOptionBadges}>
                          <span className={styles.pickerRoofTag}>
                            <RoofChipIcon roof={venue.roof} size={13} />
                            <span>{venue.roof === 'open' ? 'Open' : venue.roof === 'retractable' ? 'Retractable' : 'Fixed'}</span>
                          </span>
                          <span
                            className={`${styles.leagueChip} ${
                              venue.league === 'MLB'
                                ? styles.leagueChipMlb
                                : venue.league === 'NFL'
                                  ? styles.leagueChipNfl
                                  : styles.leagueChipMilb
                            }`}
                          >
                            {venue.league}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {showEmptyDropdown && (
                <div className={styles.pickerDropdown} role="status">
                  <div className={styles.pickerEmpty}>
                    {allVenues || activeLeague === 'MLB'
                      ? `No venues matching "${query.trim()}". Try a team name, stadium, or city.`
                      : `Loading ${activeLeague} venues…`}
                  </div>
                </div>
              )}
            </div>

            {/* 1-Tap Popular Venue Chips */}
            <div className={styles.popularRow} aria-label="Popular venues">
              <span className={styles.popularLabel}>Popular:</span>
              <div className={styles.popularChips}>
                {POPULAR_CHIPS.map((chip) =>
                  chip.league === 'MLB' ? (
                    <button
                      key={chip.id}
                      type="button"
                      className={`${styles.popularChip} ${selectedMlbId === chip.id ? styles.popularChipActive : ''}`}
                      aria-pressed={selectedMlbId === chip.id}
                      onClick={() => selectMlbPark(chip.id)}
                    >
                      <BaseballIcon size={13} className={styles.popularChipIcon} />
                      <span>{chip.label}</span>
                    </button>
                  ) : (
                    <Link
                      key={chip.id}
                      href={`/stadium/${chip.id}`}
                      className={styles.popularChip}
                    >
                      <FootballIcon size={13} className={styles.popularChipIcon} />
                      <span>{chip.label}</span>
                    </Link>
                  ),
                )}
              </div>
            </div>

            {/* Quiet utility footer inside command card */}
            <div className={styles.commandFooter}>
              <span className={styles.commandFooterNote}>
                MLB ballparks load inline below; NFL &amp; MiLB venues open full shade guides.
              </span>
              <div className={styles.commandFooterLinks}>
                <Link href="/seats-shade-finder" className={styles.commandFooterLink}>
                  <span>NFL &amp; MiLB Finder</span>
                  <ArrowRightIcon size={14} />
                </Link>
                <Link href="/stadiums" className={styles.commandFooterLink}>
                  <span>All {VENUE_COUNT} Venues</span>
                  <ArrowRightIcon size={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* Inline MLB ShadeFinder Workspace (mounted immediately when an MLB park is chosen) */}
          {selectedMlbPark && (
            <div ref={workspaceRef} className={styles.workspaceCard} aria-label={`${selectedMlbPark.name} inline shade map`}>
              <div className={styles.workspaceHeader}>
                <div className={styles.workspaceTitleGroup}>
                  <span className={`${styles.leagueChip} ${styles.leagueChipMlb}`}>MLB</span>
                  <h2 className={styles.workspaceTitle}>{selectedMlbPark.name}</h2>
                  <span className={styles.workspaceMeta}>
                    <CompassIcon size={13} />
                    <span>
                      {selectedMlbPark.orientation}° {compassPoint(selectedMlbPark.orientation)}
                    </span>
                  </span>
                </div>
                <div className={styles.workspaceActions}>
                  <Link href={`/stadium/${selectedMlbPark.id}`} className={styles.workspacePageLink}>
                    <span>Full stadium guide</span>
                    <ArrowRightIcon size={14} />
                  </Link>
                  <button
                    type="button"
                    className={styles.workspaceCloseBtn}
                    onClick={clearMlbPark}
                    aria-label="Close inline shade map"
                  >
                    <XIcon size={15} />
                    <span>Close</span>
                  </button>
                </div>
              </div>
              <div className={styles.workspaceBody}>
                <ShadeFinder
                  key={selectedMlbPark.id}
                  parks={parks}
                  lockedStadiumId={selectedMlbPark.id}
                />
              </div>
            </div>
          )}
        </section>

        {/* Featured Stadiums Showcase Shelf */}
        <section className={styles.showcaseSection} aria-labelledby="featured-stadiums-heading">
          <div className={styles.sectionHeaderRow}>
            <div>
              <p className={styles.sectionEyebrow}>Featured Venues</p>
              <h2 id="featured-stadiums-heading" className={styles.sectionTitle}>
                Popular Stadium Shade Guides
              </h2>
            </div>
            <Link href="/stadiums" className={styles.sectionActionLink}>
              <span>Browse all {VENUE_COUNT} venues</span>
              <ArrowRightIcon size={15} />
            </Link>
          </div>

          <div className={styles.showcaseGrid}>
            {featuredVenues.map((venue) => {
              const leagueChipClass =
                venue.league === 'MLB'
                  ? styles.leagueChipMlb
                  : venue.league === 'NFL'
                    ? styles.leagueChipNfl
                    : styles.leagueChipMilb;

              return (
                <Link
                  key={venue.id}
                  href={`/stadium/${venue.id}`}
                  className={styles.venueCard}
                >
                  <div className={styles.venueCardTop}>
                    <span className={`${styles.leagueChip} ${leagueChipClass}`}>{venue.league}</span>
                    <span className={styles.orientationBadge}>
                      <CompassIcon size={13} />
                      <span>
                        {venue.orientation}° {compassPoint(venue.orientation)}
                      </span>
                    </span>
                  </div>

                  <h3 className={styles.venueCardName}>{venue.name}</h3>
                  <p className={styles.venueCardMeta}>
                    {venue.team} · {venue.city}, {venue.state}
                  </p>
                  <p className={styles.venueCardTakeaway}>{venue.takeaway}</p>

                  <div className={styles.venueCardFooter}>
                    <span className={styles.roofChip}>
                      <RoofChipIcon roof={venue.roof} size={14} />
                      <span>{ROOF_LABEL[venue.roof]}</span>
                    </span>
                    <span className={styles.venueCardCta}>
                      <span>View guide</span>
                      <ArrowRightIcon size={14} />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Editorial 4-Pillar Methodology Strip */}
        <section className={styles.methodologySection} aria-labelledby="home-methodology-title">
          <div className={styles.methodologyHeader}>
            <p className={styles.sectionEyebrow}>Built On Measured Geometry</p>
            <h2 id="home-methodology-title" className={styles.sectionTitle}>
              Find Shaded Seats at MLB, MiLB &amp; NFL Stadiums
            </h2>
            <p className={`${styles.methodologyLead} home-methodology-lead`}>
              The Shadium covers {VENUE_COUNT} venues across Major League Baseball (all {MLB_COUNT} ballparks),
              Minor League Baseball ({MILB_COUNT} parks), and the NFL ({NFL_COUNT} team guides across 30 stadiums).
              Pick your game to see how sun and shade shift across the stands from first pitch to the final out.
            </p>
          </div>

          <div className={styles.pillarsGrid}>
            <article className={styles.pillarCard}>
              <span className={styles.pillarIconBadge} aria-hidden="true">
                <CompassIcon size={20} />
              </span>
              <h3 className={styles.pillarTitle}>Each ballpark&apos;s real layout</h3>
              <p className={styles.pillarBody}>
                Every park faces its own compass bearing, verified from aerial imagery, and the map reflects its real seating tiers.
              </p>
            </article>

            <article className={styles.pillarCard}>
              <span className={styles.pillarIconBadge} aria-hidden="true">
                <ClockIcon size={20} />
              </span>
              <h3 className={styles.pillarTitle}>Your actual first pitch</h3>
              <p className={styles.pillarBody}>
                Sun altitude and azimuth are computed via NREL SPA for the real start time in the stadium&apos;s local timezone.
              </p>
            </article>

            <article className={styles.pillarCard}>
              <span className={styles.pillarIconBadge} aria-hidden="true">
                <RoofFixedIcon size={20} />
              </span>
              <h3 className={styles.pillarTitle}>Decks and roofs count</h3>
              <p className={styles.pillarBody}>
                Rows tucked beneath an upper deck, overhang, or canopy stay out of direct sun even at noon, with confidence ratings.
              </p>
            </article>

            <article className={styles.pillarCard}>
              <span className={styles.pillarIconBadge} aria-hidden="true">
                <SunIcon size={20} />
              </span>
              <h3 className={styles.pillarTitle}>The whole game, not just first pitch</h3>
              <p className={styles.pillarBody}>
                Shade moves as the sun drops, so each section tracks sun or shade every half hour, labelled by inning.
              </p>
            </article>
          </div>

          {/* Editorial league & resource strip preserving deep internal links */}
          <div className={styles.editorialBand}>
            <div className={styles.editorialCol}>
              <h3 className={styles.editorialHeading}>Explore by League &amp; Guide</h3>
              <p className={styles.editorialCopy}>
                Compare all {MLB_COUNT} ballparks in our{' '}
                <Link href="/guide/best-shaded-seats-mlb">MLB Shaded Seats Comparison Table</Link>, explore{' '}
                <Link href="/league/nfl">NFL stadium sun guides</Link> (including{' '}
                <Link href="/stadium/sofi-stadium-rams">SoFi Stadium</Link>), or browse{' '}
                <Link href="/league/milb">{MILB_COUNT} Minor League ballparks</Link> such as{' '}
                <Link href="/stadium/las-vegas-aviators">Las Vegas Ballpark</Link>.
              </p>
            </div>
            <div className={styles.editorialActions}>
              <Link href="/guide/best-shaded-seats-mlb" className={styles.editorialPrimaryBtn}>
                <span>Compare All {MLB_COUNT} MLB Parks</span>
                <ArrowRightIcon size={15} />
              </Link>
              <Link href="/how-it-works" className={styles.editorialSecondaryBtn}>
                <span>How Our Model Works</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Refined Visible FAQ Accordion (verbatim sync with FAQPage JSON-LD) */}
        <section className={styles.faqSection} aria-labelledby="home-faq-title">
          <div className={styles.faqHeader}>
            <p className={styles.sectionEyebrow}>Frequently Asked Questions</p>
            <h2 id="home-faq-title" className={styles.sectionTitle}>
              Common questions
            </h2>
          </div>

          <div className={styles.faqList}>
            {HOMEPAGE_FAQS.map((item, idx) => (
              <details key={item.question} className={styles.faqItem} open={idx === 0}>
                <summary className={styles.faqSummary}>
                  <span className={styles.faqQuestion}>{item.question}</span>
                  <ChevronDownIcon size={18} className={styles.faqChevron} />
                </summary>
                <div className={styles.faqBody}>
                  <p className={styles.faqAnswer}>{item.answer}</p>
                </div>
              </details>
            ))}
          </div>

          <p className={styles.faqMore}>
            Have more questions? <Link href="/faq">Read the full FAQ</Link>.
          </p>
        </section>

        <PWAInstallPrompt />
      </div>
  );
}

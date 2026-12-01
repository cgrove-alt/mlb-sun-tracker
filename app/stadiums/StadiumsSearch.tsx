'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  BaseballIcon,
  FootballIcon,
  MapPinIcon,
  RoofFixedIcon,
  RoofOpenIcon,
  RoofRetractableIcon,
  SearchIcon,
  StadiumIcon,
  XIcon,
} from '../../src/components/Icons';
import styles from './StadiumsSearch.module.css';

export interface SearchableVenue {
  id: string;
  name: string;
  team: string;
  league: 'MLB' | 'NFL' | 'MiLB';
  city: string;
  state: string;
  roof: string;
}

interface StadiumsSearchProps {
  venues: SearchableVenue[];
}

function formatRoof(roof: string): string {
  if (roof === 'fixed') return 'Fixed Roof';
  if (roof === 'retractable') return 'Retractable Roof';
  return 'Open Air';
}

function RoofChipIcon({ roof }: { roof: string }) {
  if (roof === 'fixed') return <RoofFixedIcon size={13} />;
  if (roof === 'retractable') return <RoofRetractableIcon size={13} />;
  return <RoofOpenIcon size={13} />;
}

function LeaguePillIcon({ league }: { league: 'ALL' | 'MLB' | 'NFL' | 'MiLB' }) {
  if (league === 'MLB' || league === 'MiLB') return <BaseballIcon size={14} />;
  if (league === 'NFL') return <FootballIcon size={14} />;
  return <StadiumIcon size={14} />;
}

function leagueTagClass(league: 'MLB' | 'NFL' | 'MiLB'): string {
  if (league === 'NFL') return styles.leagueTagNfl;
  if (league === 'MiLB') return styles.leagueTagMilb;
  return styles.leagueTagMlb;
}

export default function StadiumsSearch({ venues }: StadiumsSearchProps) {
  const searchParams = useSearchParams();
  const paramQ = searchParams?.get('q') ?? '';
  const [query, setQuery] = useState(paramQ);
  const [leagueFilter, setLeagueFilter] = useState<'ALL' | 'MLB' | 'NFL' | 'MiLB'>('ALL');
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    setQuery(paramQ);
    setShowAll(false);
  }, [paramQ]);

  const trimmed = query.trim().toLowerCase();
  const isFiltering = trimmed.length > 0 || leagueFilter !== 'ALL';

  const matches = useMemo(() => {
    if (!isFiltering) return [];
    return venues
      .filter((v) => (leagueFilter === 'ALL' ? true : v.league === leagueFilter))
      .filter((v) => {
        if (!trimmed) return true;
        return (
          v.name.toLowerCase().includes(trimmed) ||
          v.team.toLowerCase().includes(trimmed) ||
          v.city.toLowerCase().includes(trimmed) ||
          v.state.toLowerCase().includes(trimmed) ||
          v.league.toLowerCase().includes(trimmed)
        );
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [venues, trimmed, leagueFilter, isFiltering]);

  const visibleMatches = showAll ? matches : matches.slice(0, 36);

  return (
    <section className={styles.searchSection} aria-label="Search all stadiums">
      <div className={styles.searchDock}>
        <form
          className={styles.searchForm}
          role="search"
          aria-label="Stadium directory search"
          onSubmit={(e) => e.preventDefault()}
        >
          <label htmlFor="stadiums-directory-search" className={styles.srOnly}>
            Search all {venues.length} MLB, NFL, and MiLB stadiums
          </label>
          <div className={styles.inputWrap}>
            <SearchIcon size={18} className={styles.searchIcon} />
            <input
              id="stadiums-directory-search"
              type="search"
              name="q"
              className={styles.searchInput}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowAll(false);
              }}
              placeholder={`Search ${venues.length} stadiums by ballpark, team, or city…`}
            />
          </div>
          {query && (
            <button
              type="button"
              className={styles.clearBtn}
              onClick={() => {
                setQuery('');
                setShowAll(false);
              }}
              aria-label="Clear search"
            >
              <XIcon size={15} />
              <span>Clear</span>
            </button>
          )}
        </form>

        <div className={styles.filterPills} role="group" aria-label="Filter by league">
          {(['ALL', 'MLB', 'NFL', 'MiLB'] as const).map((league) => (
            <button
              key={league}
              type="button"
              className={`${styles.pill} ${leagueFilter === league ? styles.pillActive : ''}`}
              aria-pressed={leagueFilter === league}
              onClick={() => {
                setLeagueFilter(league);
                setShowAll(false);
              }}
            >
              <LeaguePillIcon league={league} />
              <span>{league === 'ALL' ? `All Leagues (${venues.length})` : league}</span>
            </button>
          ))}
        </div>
      </div>

      {isFiltering && (
        <div className={styles.resultsPanel} aria-live="polite">
          <p className={styles.resultsCount}>
            {matches.length === 0
              ? `No stadiums found matching "${query.trim()}".`
              : `Showing ${visibleMatches.length} of ${matches.length} matching venue${matches.length === 1 ? '' : 's'}`}
          </p>
          {visibleMatches.length > 0 && (
            <div className={styles.resultsGrid}>
              {visibleMatches.map((v) => (
                <Link key={v.id} href={`/stadium/${v.id}`} className={styles.resultCard}>
                  <div className={styles.resultTop}>
                    <span className={styles.resultName}>{v.name}</span>
                    <span className={`${styles.leagueTag} ${leagueTagClass(v.league)}`}>
                      {v.league}
                    </span>
                  </div>
                  <span className={styles.resultTeam}>{v.team}</span>
                  <div className={styles.resultChips}>
                    <span className={styles.metaChip}>
                      <MapPinIcon size={13} />
                      <span>{v.city}, {v.state}</span>
                    </span>
                    <span className={styles.metaChip}>
                      <RoofChipIcon roof={v.roof} />
                      <span>{formatRoof(v.roof)}</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
          {matches.length > 36 && !showAll && (
            <div className={styles.showMoreWrap}>
              <button
                type="button"
                className={styles.showMoreBtn}
                onClick={() => setShowAll(true)}
              >
                Show all {matches.length} matching venues
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

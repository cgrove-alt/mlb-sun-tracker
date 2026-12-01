'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRightIcon,
  MapPinIcon,
  RoofFixedIcon,
  RoofOpenIcon,
  RoofRetractableIcon,
  SearchIcon,
  StadiumIcon,
  XIcon,
} from '../../../src/components/Icons';
import styles from './LeagueClient.module.css';

interface VenueItem {
  id: string;
  name: string;
  team: string;
  city: string;
  state: string;
  capacity: number;
  roof: 'open' | 'retractable' | 'fixed' | string;
  level?: string;
}

interface LeagueClientProps {
  leagueName: string;
  venues: VenueItem[];
  showLevelFilter?: boolean;
}

const MILB_LEVEL_OPTIONS = ['all', 'AAA', 'AA', 'A+', 'A'] as const;

export default function LeagueClient({
  leagueName,
  venues,
  showLevelFilter = false,
}: LeagueClientProps) {
  const [query, setQuery] = useState('');
  const [roof, setRoof] = useState<string>('all');
  const [level, setLevel] = useState<string>('all');
  const [sort, setSort] = useState<string>('name-asc');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = venues.filter((v) =>
      q
        ? v.name.toLowerCase().includes(q) ||
          v.team.toLowerCase().includes(q) ||
          v.city.toLowerCase().includes(q) ||
          v.state.toLowerCase().includes(q)
        : true
    );

    if (roof !== 'all') {
      list = list.filter((v) => v.roof === roof);
    }

    if (showLevelFilter && level !== 'all') {
      list = list.filter((v) => v.level === level);
    }

    switch (sort) {
      case 'name-asc':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'name-desc':
        list.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case 'capacity-desc':
        list.sort((a, b) => b.capacity - a.capacity);
        break;
      case 'capacity-asc':
        list.sort((a, b) => a.capacity - b.capacity);
        break;
      default:
        break;
    }

    return list;
  }, [venues, query, roof, level, sort, showLevelFilter]);

  const hasActiveFilters = query.trim().length > 0 || roof !== 'all' || level !== 'all';

  return (
    <div className={styles.leagueClient}>
      <div className={styles.filterBar}>
        <div className={styles.controls}>
          <div className={styles.searchWrap}>
            <SearchIcon size={17} className={styles.searchIcon} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search venues, teams, cities…"
              aria-label={`Search ${leagueName} venues`}
              className={styles.searchInput}
            />
            {query && (
              <button
                type="button"
                className={styles.clearInlineBtn}
                onClick={() => setQuery('')}
                aria-label="Clear search"
              >
                <XIcon size={15} />
              </button>
            )}
          </div>

          <div className={styles.filters}>
            <label className={styles.filter}>
              <span className={styles.filterLabel}>Roof</span>
              <select
                value={roof}
                onChange={(e) => setRoof(e.target.value)}
                className={styles.filterSelect}
              >
                <option value="all">All Roofs</option>
                <option value="open">Open Air</option>
                <option value="retractable">Retractable</option>
                <option value="fixed">Fixed Roof</option>
              </select>
            </label>
            <label className={styles.filter}>
              <span className={styles.filterLabel}>Sort</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className={styles.filterSelect}
              >
                <option value="name-asc">Name (A→Z)</option>
                <option value="name-desc">Name (Z→A)</option>
                <option value="capacity-desc">Capacity (High→Low)</option>
                <option value="capacity-asc">Capacity (Low→High)</option>
              </select>
            </label>
          </div>
        </div>

        {showLevelFilter && (
          <div className={styles.levelRow} role="group" aria-label="Filter by MiLB level">
            <span className={styles.filterLabel}>Level</span>
            <div className={styles.levelPills}>
              {MILB_LEVEL_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={`${styles.levelPill} ${level === opt ? styles.levelPillActive : ''}`}
                  aria-pressed={level === opt}
                  onClick={() => setLevel(opt)}
                >
                  {opt === 'all' ? 'All Levels' : opt}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className={styles.filterMeta}>
          <span className={styles.resultCount} aria-live="polite">
            Showing {filtered.length} of {venues.length} venues
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              className={styles.resetBtn}
              onClick={() => {
                setQuery('');
                setRoof('all');
                setLevel('all');
              }}
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      <div className={styles.grid}>
        {filtered.map((venue) => (
          <Link key={venue.id} href={`/stadium/${venue.id}`} className={styles.card}>
            <div className={styles.cardHead}>
              <h3>{venue.name}</h3>
              <span
                className={`${styles.badge} ${
                  venue.roof === 'fixed'
                    ? styles.badgeCovered
                    : venue.roof === 'retractable'
                      ? styles.badgeRetractable
                      : styles.badgeOpen
                }`}
              >
                {venue.roof === 'fixed' ? (
                  <>
                    <RoofFixedIcon size={13} />
                    <span>Fixed Roof</span>
                  </>
                ) : venue.roof === 'retractable' ? (
                  <>
                    <RoofRetractableIcon size={13} />
                    <span>Retractable</span>
                  </>
                ) : (
                  <>
                    <RoofOpenIcon size={13} />
                    <span>Open Air</span>
                  </>
                )}
              </span>
            </div>

            <p className={styles.teamLine}>
              <span>{venue.team}</span>
              {venue.level && <span className={styles.levelTag}>{venue.level}</span>}
            </p>

            <div className={styles.chipsRow}>
              <span className={styles.metaChip}>
                <MapPinIcon size={13} />
                <span>{venue.city}, {venue.state}</span>
              </span>
              {venue.capacity > 0 && (
                <span className={styles.metaChip}>
                  <StadiumIcon size={13} />
                  <span>{venue.capacity.toLocaleString()} seats</span>
                </span>
              )}
            </div>

            <div className={styles.cardFooter}>
              <span className={styles.cta}>
                <span>View Shade Guide</span>
                <ArrowRightIcon size={15} />
              </span>
            </div>
          </Link>
        ))}
        {filtered.length === 0 && (
          <div className={styles.empty}>
            <p className={styles.emptyTitle}>No venues match your filters.</p>
            <p className={styles.emptySub}>Try clearing your search or selecting another roof type.</p>
          </div>
        )}
      </div>
    </div>
  );
}

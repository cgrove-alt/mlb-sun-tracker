'use client';

/**
 * Spatial Deck-by-Deck Section Grid ("Bowl Map | Section Grid" mobile-first view).
 *
 * Groups every public section by Deck Level and orders sections left-to-right
 * spatially around the diamond (3B Line -> Behind Home -> 1B Line -> Outfield)
 * with >= 44px tappable labeled chips and 7-step inning shade micro-bars.
 */
import { useEffect, useMemo, useState } from 'react';
import type { DetailedSection } from '../../types/stadium-complete';
import type { SectionGameShade } from '../../utils/gameShade';
import type { ShadeStatus } from '../../utils/shadeEngine';
import { resolvePrimarySectionId } from '../../data/mlbDeckRings';
import { compactSectionLabel, groupSectionsSpatially } from './finderModel';
import styles from './SpatialSectionGrid.module.css';

export interface SpatialSectionGridProps {
  park: {
    id: string;
    name: string;
    orientation: number;
    roof: 'open' | 'retractable' | 'fixed';
  };
  sections: readonly DetailedSection[];
  shadeById: ReadonlyMap<string, SectionGameShade>;
  /** Active half-hour step index (0..6). */
  step: number;
  selectedId?: string;
  compareId?: string;
  /** Optional controlled deck filter ('all' or a deck id). */
  activeDeckId?: string;
  onActiveDeckChange?: (deckId: string) => void;
  onSelectSection: (sectionId: string) => void;
}

const STATUS_LABEL: Record<ShadeStatus, string> = {
  shaded: 'Shaded',
  partial: 'Partial shade',
  sun: 'Direct sun',
};

export default function SpatialSectionGrid({
  park,
  sections,
  shadeById,
  step,
  selectedId,
  compareId,
  activeDeckId: controlledDeckId,
  onActiveDeckChange,
  onSelectSection,
}: SpatialSectionGridProps) {
  const [internalDeckId, setInternalDeckId] = useState<string>('all');
  useEffect(() => {
    setInternalDeckId('all');
  }, [park.id]);

  const activeDeckId = controlledDeckId ?? internalDeckId;

  const deckGroups = useMemo(
    () => groupSectionsSpatially(park.id, sections, park.orientation, park.roof),
    [park.id, sections, park.orientation, park.roof],
  );

  const primaryIds = useMemo(
    () => new Set(deckGroups.flatMap((g) => g.zones.flatMap((z) => z.sectionIds))),
    [deckGroups],
  );
  const resolvedSelectedId = selectedId ? resolvePrimarySectionId(park.id, selectedId, primaryIds) : undefined;
  const resolvedCompareId = compareId ? resolvePrimarySectionId(park.id, compareId, primaryIds) : undefined;

  const visibleGroups = useMemo(() => {
    if (activeDeckId === 'all') return deckGroups;
    const filtered = deckGroups.filter((g) => g.deckId === activeDeckId);
    return filtered.length > 0 ? filtered : deckGroups;
  }, [deckGroups, activeDeckId]);

  const setDeck = (deckId: string) => {
    if (onActiveDeckChange) onActiveDeckChange(deckId);
    else setInternalDeckId(deckId);
  };

  return (
    <div className={styles.wrapper} aria-label={`${park.name} sections grouped by deck and field side`}>
      {/* Deck Level Filter Strip */}
      <div className={styles.deckBar} role="group" aria-label="Filter section grid by deck level">
        <button
          type="button"
          className={`${styles.deckPill} ${activeDeckId === 'all' ? styles.deckPillActive : ''}`}
          aria-pressed={activeDeckId === 'all'}
          onClick={() => setDeck('all')}
        >
          All Decks
        </button>
        {deckGroups.map((group) => (
          <button
            key={group.deckId}
            type="button"
            className={`${styles.deckPill} ${activeDeckId === group.deckId ? styles.deckPillActive : ''}`}
            aria-pressed={activeDeckId === group.deckId}
            onClick={() => setDeck(group.deckId)}
          >
            {group.shortLabel}
          </button>
        ))}
      </div>

      {/* Deck Cards */}
      <div className={styles.deckList}>
        {visibleGroups.map((group) => (
          <section key={group.deckId} className={styles.deckCard} aria-label={group.deckLabel}>
            <div className={styles.deckHeader}>
              <h3 className={styles.deckTitle}>{group.deckLabel}</h3>
              <span className={styles.deckCount}>{group.totalSections} sections</span>
            </div>

            <div className={styles.zonesGrid}>
              {group.zones.map((zone) => (
                <div key={zone.zoneId} className={styles.zoneBlock}>
                  <span className={styles.zoneLabel}>{zone.zoneLabel}</span>
                  <div className={styles.chipGrid}>
                    {zone.sectionIds.map((id) => {
                      const shade = shadeById.get(id);
                      const status: ShadeStatus | 'none' = shade ? (shade.samples[step]?.status ?? 'none') : 'none';
                      const isSelected = resolvedSelectedId === id;
                      const isCompared = resolvedCompareId === id && resolvedCompareId !== resolvedSelectedId;

                      return (
                        <button
                          key={id}
                          type="button"
                          className={[
                            styles.chip,
                            styles[`chip_${status}`],
                            isSelected ? styles.chipSelected : '',
                            isCompared ? styles.chipCompared : '',
                          ]
                            .filter(Boolean)
                            .join(' ')}
                          aria-pressed={isSelected}
                          aria-label={
                            shade
                              ? `Section ${id}, ${group.deckLabel}, ${zone.zoneLabel}: ${STATUS_LABEL[shade.samples[step]?.status ?? 'shaded']}`
                              : `Section ${id}`
                          }
                          onClick={() => onSelectSection(id)}
                        >
                          <span className={styles.chipTop}>
                            <span className={`${styles.dot} ${styles[`dot_${status}`]}`} aria-hidden="true" />
                            <span className={styles.chipId}>{compactSectionLabel(id)}</span>
                          </span>
                          {shade && (
                            <span className={styles.microStrip} aria-hidden="true">
                              {shade.samples.map((sample, idx) => (
                                <span
                                  key={sample.minutesFromStart}
                                  className={`${styles.microBar} ${styles[`bar_${sample.status}`]} ${idx === step ? styles.microBarActive : ''}`}
                                />
                              ))}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

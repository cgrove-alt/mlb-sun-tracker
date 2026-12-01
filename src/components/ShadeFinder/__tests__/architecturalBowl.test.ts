/** @jest-environment jsdom */
import React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { MLB_STADIUMS } from '../../../data/stadiums';
import { getStadiumSections } from '../../../data/stadium-data-aggregator';
import { STADIUM_STRUCTURES, genericStructure } from '../../../data/stadiumStructures';
import {
  MLB_DECK_RINGS,
  isExcludedFromPrimaryBowl,
  isPrimaryPublicSection,
} from '../../../data/mlbDeckRings';
import { parkGameShade } from '../../../utils/parkShade';
import { stadiumLocalToUTC } from '../../../utils/stadiumTime';
import {
  BOWL_COMPASS_R,
  BOWL_OUTER_R,
  BOWL_SUN_ORB_R,
  bowlPolarToXY,
  groupSectionsSpatially,
  layoutArchitecturalBowl,
  type ArchitecturalWedge,
} from '../finderModel';
import ArchitecturalBowlMap from '../ArchitecturalBowlMap';
import SpatialSectionGrid from '../SpatialSectionGrid';
import { yankeesSections } from '../../../data/sections/mlb/yankees';
import { redsoxSections } from '../../../data/sections/mlb/redsox';
import { raysSections } from '../../../data/sections/mlb/rays';

function wedgesOverlapInPolar(a: ArchitecturalWedge, b: ArchitecturalWedge): boolean {
  if (a.rOut <= b.rIn + 0.01 || b.rOut <= a.rIn + 0.01) return false;
  for (const shift of [-360, 0, 360]) {
    const lo = Math.max(a.startDeg, b.startDeg + shift);
    const hi = Math.min(a.endDeg, b.endDeg + shift);
    if (hi - lo > 0.001) return true;
  }
  return false;
}

describe('Architectural Bowl Geometric Quality Gate (all 30 MLB parks)', () => {
  it('enforces external Sun-Path Compass Ring strictly outside rBowlMax + 18%', () => {
    expect(BOWL_COMPASS_R).toBeGreaterThanOrEqual(BOWL_OUTER_R * 1.18);
    expect(BOWL_COMPASS_R - BOWL_SUN_ORB_R).toBeGreaterThan(BOWL_OUTER_R + 20);
  });

  it.each(MLB_STADIUMS.map((s) => [s.id, s] as const))(
    '%s: 0 overlaps, 0 slivers, 0 non-public clutter, 0 sun-orb collisions across 7 steps, 100% public coverage',
    async (_id, park) => {
      const sections = await getStadiumSections(park.id, 'MLB');
      const structure = STADIUM_STRUCTURES[park.id] ?? genericStructure(park.id, park.roof, sections);
      const manifest = MLB_DECK_RINGS[park.id];
      expect(manifest).toBeDefined();

      // Every non-suite / non-wheelchair tier in the park structure must be mapped in mlbDeckRings.
      const mappedTiers = new Set(manifest.rings.flatMap((r) => [...r.tierKeys]));
      for (const tierKey of Object.keys(structure.tiers)) {
        if (tierKey === 'suite' || tierKey === 'wheelchair') continue;
        expect(mappedTiers.has(tierKey)).toBe(true);
      }

      const allIds = new Set(sections.map((s) => s.id));
      const expectedPrimary = sections.filter((s) => isPrimaryPublicSection(park.id, s, structure, allIds));
      const expectedPrimaryIds = new Set(expectedPrimary.map((s) => s.id));

      const layoutAll = layoutArchitecturalBowl(park.id, sections, park.orientation, park.roof, 'all', structure);
      const spatial = groupSectionsSpatially(park.id, sections, park.orientation, park.roof, structure);
      const spatialIds = new Set(spatial.flatMap((g) => g.zones.flatMap((z) => z.sectionIds)));

      // 100% primary public section coverage in both bowl and spatial grid.
      expect(layoutAll.wedges).toHaveLength(expectedPrimary.length);
      expect(spatialIds.size).toBe(expectedPrimary.length);
      for (const id of expectedPrimaryIds) {
        expect(spatialIds.has(id)).toBe(true);
      }

      // 0 excluded clutter tiles (suites, wheelchair, unrated, micro-dots, Fenway aliases) in primary rings.
      for (const w of layoutAll.wedges) {
        const sec = sections.find((s) => s.id === w.id)!;
        const tk = structure.tierOf(w.id);
        expect(isExcludedFromPrimaryBowl(park.id, sec, tk, allIds)).toBe(false);
        expect(tk).not.toBeNull();
        expect(tk).not.toBe('suite');
        expect(tk).not.toBe('wheelchair');
      }

      // Check All Decks + every individual deck tab for 0 overlaps & 0 slivers.
      const modes = ['all', ...layoutAll.decks.map((d) => d.id)];
      for (const mode of modes) {
        const layout =
          mode === 'all'
            ? layoutAll
            : layoutArchitecturalBowl(park.id, sections, park.orientation, park.roof, mode, structure);

        expect(layout.bowlOuterR).toBeLessThanOrEqual(BOWL_OUTER_R);
        expect(layout.compassRingR).toBeGreaterThanOrEqual(layout.bowlOuterR * 1.18);

        for (let i = 0; i < layout.wedges.length; i++) {
          const w = layout.wedges[i];
          // No slivers: minimum clean arc span, width, and radial depth.
          expect(w.spanDeg).toBeGreaterThanOrEqual(2.2);
          expect(w.arcWidth).toBeGreaterThanOrEqual(4.5);
          expect(w.radialDepth).toBeGreaterThanOrEqual(14);
          // Positive wedge area proxy.
          expect(w.arcWidth * w.radialDepth).toBeGreaterThanOrEqual(80);

          for (let j = i + 1; j < layout.wedges.length; j++) {
            expect(wedgesOverlapInPolar(w, layout.wedges[j])).toBe(false);
          }
        }
      }

      // 0 sun-orb / seat collisions across all 7 half-hour steps of a summer afternoon game.
      const firstPitch = stadiumLocalToUTC('2026-07-15', '13:05', park.timezone);
      const shade = parkGameShade(park, sections, firstPitch, 2);
      expect(shade.sun).toHaveLength(7);
      for (const sun of shade.sun) {
        const theta = ((sun.azimuthDeg - park.orientation) % 360 + 360) % 360;
        const [sx, sy] = bowlPolarToXY(layoutAll.compassRingR, theta);
        const sunCenterDist = Math.hypot(sx, sy);
        expect(sunCenterDist - BOWL_SUN_ORB_R).toBeGreaterThan(layoutAll.bowlOuterR + 20);
      }
    },
  );

  it('resolves excluded alias/wheelchair searches back to their parent primary wedge', () => {
    const yankeesLayout = layoutArchitecturalBowl('yankees', yankeesSections, 75, 'open', 'all');
    expect(yankeesLayout.resolveWedgeId('120AW')).toBe('120A');
    expect(yankeesLayout.resolveWedgeId('105S')).toBe('105');
    expect(yankeesLayout.resolveWedgeId('S122A')).toBe('122');

    const redsoxLayout = layoutArchitecturalBowl('redsox', redsoxSections, 45, 'open', 'all');
    expect(redsoxLayout.resolveWedgeId('D15')).toBe('F15');
    expect(redsoxLayout.resolveWedgeId('H42')).toBe('F42');
    expect(redsoxLayout.resolveWedgeId('FBC32')).toBe('F32');
  });
});

describe('ArchitecturalBowlMap & SpatialSectionGrid interactive rendering', () => {
  const yankeesPark = MLB_STADIUMS.find((p) => p.id === 'yankees')!;
  const raysPark = MLB_STADIUMS.find((p) => p.id === 'rays')!;

  it('switches decks cleanly, supports roving tabIndex keyboard nav, and fires onSelectSection', () => {
    const firstPitch = stadiumLocalToUTC('2026-07-15', '13:05', yankeesPark.timezone);
    const result = parkGameShade(yankeesPark, yankeesSections, firstPitch, 2);
    const shadeById = new Map(result.sections.map((s) => [s.sectionId, s]));
    const onSelect = jest.fn();

    render(
      React.createElement(ArchitecturalBowlMap, {
        park: yankeesPark,
        sections: yankeesSections,
        shadeById,
        sunPath: result.sun,
        step: 0,
        clockLabel: '1:05 PM',
        onSelectSection: onSelect,
      }),
    );

    const map = screen.getByRole('group', { name: /Yankee Stadium seat map/i });
    expect(map.textContent).toContain('HOME');
    expect(map.textContent).toContain('CF');
    expect(map.textContent).toContain('N');

    // Roving tabIndex: exactly 1 wedge in the Tab order; ArrowRight shifts tabIndex="0".
    const tabbable = map.querySelectorAll('path[tabindex="0"]');
    expect(tabbable).toHaveLength(1);
    fireEvent.focus(tabbable[0]);
    fireEvent.keyDown(tabbable[0], { key: 'ArrowRight' });
    const afterArrow = map.querySelectorAll('path[tabindex="0"]');
    expect(afterArrow).toHaveLength(1);
    expect(afterArrow[0]).not.toBe(tabbable[0]);

    // Switch to Main (200s) deck tab -> shows Section 214A clearly and selects it via Enter.
    const deckBar = screen.getByRole('group', { name: /Select seating deck level/i });
    fireEvent.click(within(deckBar).getByRole('button', { name: 'Main (200s)' }));
    const sec214A = screen.getByRole('button', { name: /^Section 214A,/ });
    fireEvent.keyDown(sec214A, { key: 'Enter' });
    expect(onSelect).toHaveBeenCalledWith('214A');
  });

  it('renders fixed-dome architectural overlay on Tropicana Field (rays)', () => {
    const firstPitch = stadiumLocalToUTC('2026-07-15', '13:05', raysPark.timezone);
    const result = parkGameShade(raysPark, raysSections, firstPitch, 2);
    const shadeById = new Map(result.sections.map((s) => [s.sectionId, s]));

    render(
      React.createElement(ArchitecturalBowlMap, {
        park: raysPark,
        sections: raysSections,
        shadeById,
        sunPath: result.sun,
        step: 0,
        clockLabel: '1:05 PM',
        onSelectSection: jest.fn(),
      }),
    );

    expect(screen.getByText(/Fixed dome · all seats shaded/i)).toBeInTheDocument();
  });

  it('renders SpatialSectionGrid grouped by deck & field zone with tappable section chips', () => {
    const firstPitch = stadiumLocalToUTC('2026-07-15', '13:05', yankeesPark.timezone);
    const result = parkGameShade(yankeesPark, yankeesSections, firstPitch, 2);
    const shadeById = new Map(result.sections.map((s) => [s.sectionId, s]));
    const onSelect = jest.fn();

    render(
      React.createElement(SpatialSectionGrid, {
        park: yankeesPark,
        sections: yankeesSections,
        shadeById,
        step: 0,
        selectedId: '214A',
        onSelectSection: onSelect,
      }),
    );

    expect(screen.getAllByText('3B Line').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Behind Home').length).toBeGreaterThan(0);
    expect(screen.getAllByText('1B Line').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Outfield').length).toBeGreaterThan(0);

    const chip214A = screen.getByRole('button', { name: /^Section 214A,/ });
    expect(chip214A).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(screen.getByRole('button', { name: /^Section 107,/ }));
    expect(onSelect).toHaveBeenCalledWith('107');
  });

  it('resolves alias selectedId/compareId and resets local deck filter on park switch in SpatialSectionGrid', () => {
    const firstPitch = stadiumLocalToUTC('2026-07-15', '13:05', yankeesPark.timezone);
    const yankeesRes = parkGameShade(yankeesPark, yankeesSections, firstPitch, 2);
    const yankeesById = new Map(yankeesRes.sections.map((s) => [s.sectionId, s]));

    const { rerender } = render(
      React.createElement(SpatialSectionGrid, {
        park: yankeesPark,
        sections: yankeesSections,
        shadeById: yankeesById,
        step: 0,
        selectedId: '120AW',
        onSelectSection: jest.fn(),
      }),
    );

    // Alias "120AW" resolves to primary chip "120A" (parity with ArchitecturalBowlMap).
    expect(screen.getByRole('button', { name: /^Section 120A,/ })).toHaveAttribute('aria-pressed', 'true');

    // Pick a deck tab, then switch parks -> local deck resets cleanly to "All Decks".
    const deckFilter = screen.getByRole('group', { name: /Filter section grid by deck level/i });
    fireEvent.click(within(deckFilter).getByRole('button', { name: 'Main' }));
    expect(within(deckFilter).getByRole('button', { name: 'Main' })).toHaveAttribute('aria-pressed', 'true');

    const raysRes = parkGameShade(raysPark, raysSections, firstPitch, 2);
    const raysById = new Map(raysRes.sections.map((s) => [s.sectionId, s]));
    rerender(
      React.createElement(SpatialSectionGrid, {
        park: raysPark,
        sections: raysSections,
        shadeById: raysById,
        step: 0,
        onSelectSection: jest.fn(),
      }),
    );

    expect(within(deckFilter).getByRole('button', { name: 'All Decks' })).toHaveAttribute('aria-pressed', 'true');
  });
});

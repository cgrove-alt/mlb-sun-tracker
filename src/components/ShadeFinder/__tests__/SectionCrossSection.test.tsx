/** @jest-environment jsdom */
import React from 'react';
import { render, screen } from '@testing-library/react';
import SectionCrossSection from '../SectionCrossSection';
import { computeSectionCrossSection, standFor } from '../../../utils/gameShade';
import { rowLight } from '../../../utils/shadeEngine';
import { STADIUM_STRUCTURES } from '../../../data/stadiumStructures';
import { MLB_STADIUMS } from '../../../data/stadiums';
import { yankeesSections } from '../../../data/sections/mlb/yankees';
import { raysSections } from '../../../data/sections/mlb/rays';

describe('SectionCrossSection architectural elevation cut', () => {
  const yankeesPark = MLB_STADIUMS.find((p) => p.id === 'yankees')!;
  const raysPark = MLB_STADIUMS.find((p) => p.id === 'rays')!;

  it('renders exact 1:1 row count and lit/shaded parity with shadeEngine.rowLight()', () => {
    const sec107 = yankeesSections.find((s) => s.id === '107')!;
    // Sun facing 107 from the field side so front rows are in sun and covered back rows are shaded.
    const face = sec107.standCompass!;
    const sun = { azimuthDeg: (face + 180) % 360, altitudeDeg: 55 };

    const snapshot = computeSectionCrossSection(yankeesPark, sec107, sun)!;
    const structure = STADIUM_STRUCTURES.yankees;
    const resolved = standFor(structure, '107', sec107.rows?.length)!;
    const expectedLights = rowLight(resolved.stand, face, structure.park, sun);

    const { container } = render(<SectionCrossSection data={snapshot} clockLabel="1:35 PM" />);
    const rowNodes = container.querySelectorAll('[data-row]');
    expect(rowNodes).toHaveLength(expectedLights.length);

    rowNodes.forEach((node, idx) => {
      expect(node.getAttribute('data-row')).toBe(String(idx + 1));
      expect(node.getAttribute('data-light')).toBe(expectedLights[idx]);
    });

    expect(screen.getByText(/Row-by-row elevation cut/i)).toBeInTheDocument();
    expect(screen.getByText(/Overhang · Row 6\+/)).toBeInTheDocument();
    expect(screen.getByText(/Verified Overhang Data/i)).toBeInTheDocument();
    expect(screen.getByText('← Field')).toBeInTheDocument();
  });

  it('displays USGS Lidar Stand Profile badge on lidar-measured tiers', () => {
    const sec320B = yankeesSections.find((s) => s.id === '320B')!;
    const snapshot = computeSectionCrossSection(yankeesPark, sec320B, { azimuthDeg: 210, altitudeDeg: 50 })!;
    render(<SectionCrossSection data={snapshot} clockLabel="1:05 PM" />);
    expect(screen.getByText('USGS Lidar Stand Profile')).toBeInTheDocument();
  });

  it('handles fixed domes and night games clearly', () => {
    const raySec = raysSections.find((s) => s.level === 'lower')!;
    const domeSnap = computeSectionCrossSection(raysPark, raySec, { azimuthDeg: 180, altitudeDeg: 60 })!;
    const { rerender, container } = render(<SectionCrossSection data={domeSnap} clockLabel="1:05 PM" />);
    expect(screen.getByText(/Fixed roof · all \d+ rows shaded/i)).toBeInTheDocument();
    expect(container.querySelectorAll('[data-light="sun"]')).toHaveLength(0);

    const sec214A = yankeesSections.find((s) => s.id === '214A')!;
    const nightSnap = computeSectionCrossSection(yankeesPark, sec214A, { azimuthDeg: 280, altitudeDeg: -10 })!;
    rerender(<SectionCrossSection data={nightSnap} clockLabel="9:05 PM" />);
    expect(screen.getByText(/Sun below horizon/i)).toBeInTheDocument();
    expect(container.querySelectorAll('[data-light="sun"]')).toHaveLength(0);
  });

  it('omits back-wall shadow ray on far-rim front-sun shade and guards non-contiguous headlines', () => {
    // Uncovered section with low sun in front -> far rim shades front rows (or all rows), never back wall.
    const sec104 = yankeesSections.find((s) => s.id === '104')!;
    const face = sec104.standCompass!;
    // Low 11° sun directly facing section 104: far rim (134 ft across 569 ft -> 13.2°) shades front rows!
    const farRimSnap = computeSectionCrossSection(yankeesPark, sec104, {
      azimuthDeg: (face + 180) % 360,
      altitudeDeg: 11,
    })!;
    expect(farRimSnap.sunBehindStand).toBe(false);
    expect(farRimSnap.metrics.coveredFromRow).toBeUndefined();
    expect(farRimSnap.shadedRowCount).toBeGreaterThan(0);

    const { container } = render(<SectionCrossSection data={farRimSnap} clockLabel="6:35 PM" />);
    // No shadowCutoffLine shooting rightward off the back wall into the right margin.
    const rays = container.querySelectorAll('line[marker-end]');
    expect(rays.length).toBe(3);
    // Only gridLines, treads, floorLine, and the 3 sun arrows exist; no line starts at backWallX going rightward.
    const allLines = [...container.querySelectorAll('line')];
    for (const line of allLines) {
      const x1 = Number(line.getAttribute('x1'));
      const x2 = Number(line.getAttribute('x2'));
      if (x1 > 440 && x2 > x1 + 20) {
        throw new Error(`Unexpected rightward ray from back wall: x1=${x1} -> x2=${x2}`);
      }
    }

    // Non-contiguous shade snapshot (e.g. Row 1 shaded, Row 2 sun, Rows 3..5 shaded) never mislabels Rows 1..2 as sun.
    const nonContig = {
      ...farRimSnap,
      metrics: { ...farRimSnap.metrics, rows: 5 },
      rowStates: [
        { row: 1, lit: false },
        { row: 2, lit: true },
        { row: 3, lit: false },
        { row: 4, lit: false },
        { row: 5, lit: false },
      ],
      shadedRowCount: 4,
      sunlitRowCount: 1,
      shadedFromRow: 3,
    };
    const { container: ncContainer } = render(<SectionCrossSection data={nonContig} />);
    expect(ncContainer.textContent).toContain('4 of 5 rows shaded');
    expect(ncContainer.textContent).not.toContain('Rows 1–2 sun');
  });

  it('keeps sun-behind arrows clear of back-wall height label and generates unique marker IDs in compare views', () => {
    const sec107 = yankeesSections.find((s) => s.id === '107')!;
    const behindSnap = computeSectionCrossSection(yankeesPark, sec107, {
      azimuthDeg: sec107.standCompass!,
      altitudeDeg: 50,
    })!;
    expect(behindSnap.sunBehindStand).toBe(true);

    const { container } = render(
      <>
        <SectionCrossSection data={behindSnap} clockLabel="1:35 PM" />
        <SectionCrossSection data={behindSnap} clockLabel="4:05 PM" />
      </>,
    );

    // Unique <marker id> per mounted instance via useId().
    const markers = [...container.querySelectorAll('marker')];
    expect(markers).toHaveLength(2);
    expect(markers[0].id).toBeTruthy();
    expect(markers[1].id).toBeTruthy();
    expect(markers[0].id).not.toBe(markers[1].id);

    // Every sun-behind arrow stays strictly left of backWallX (<= 430) so it never crosses ↑ 139ft.
    const sunLines = [...container.querySelectorAll('line[marker-end]')];
    expect(sunLines.length).toBe(6);
    for (const line of sunLines) {
      expect(Number(line.getAttribute('x1'))).toBeLessThanOrEqual(430);
      expect(Number(line.getAttribute('x2'))).toBeLessThan(Number(line.getAttribute('x1')));
    }
  });
});

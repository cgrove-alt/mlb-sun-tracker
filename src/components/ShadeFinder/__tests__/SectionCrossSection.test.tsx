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
});

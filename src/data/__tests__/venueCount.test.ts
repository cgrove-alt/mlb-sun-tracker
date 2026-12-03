/** @jest-environment node */
import fs from 'node:fs';
import path from 'node:path';
import { ALL_UNIFIED_VENUES } from '../unifiedVenues';
import {
  MLB_COUNT,
  MILB_COUNT,
  NFL_COUNT,
  VENUE_BREAKDOWN,
  VENUE_COUNT,
  VENUE_COUNT_LABEL,
} from '../venueCount';

describe('venueCount static constants parity & bundle decoupling', () => {
  it('matches ALL_UNIFIED_VENUES total and per-league counts exactly', () => {
    const mlbActual = ALL_UNIFIED_VENUES.filter((v) => v.league === 'MLB').length;
    const milbActual = ALL_UNIFIED_VENUES.filter((v) => v.league === 'MiLB').length;
    const nflActual = ALL_UNIFIED_VENUES.filter((v) => v.league === 'NFL').length;
    const totalActual = ALL_UNIFIED_VENUES.length;

    expect(MLB_COUNT).toBe(mlbActual);
    expect(MILB_COUNT).toBe(milbActual);
    expect(NFL_COUNT).toBe(nflActual);
    expect(VENUE_COUNT).toBe(totalActual);
    expect(MLB_COUNT + MILB_COUNT + NFL_COUNT).toBe(VENUE_COUNT);
    expect(VENUE_COUNT_LABEL).toBe(`${totalActual} venues`);
    expect(VENUE_BREAKDOWN).toBe(`${mlbActual} MLB, ${milbActual} MiLB, ${nflActual} NFL`);
  });

  it('does not statically import unifiedVenues.ts into the shared client bundle', () => {
    const source = fs.readFileSync(path.join(process.cwd(), 'src/data/venueCount.ts'), 'utf8');
    expect(source).not.toMatch(/from\s+['"][^'"]*unifiedVenues['"]/);
    expect(source).not.toMatch(/require\s*\(\s*['"][^'"]*unifiedVenues['"]\s*\)/);
  });
});

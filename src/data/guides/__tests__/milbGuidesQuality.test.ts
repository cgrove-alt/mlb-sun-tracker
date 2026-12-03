import {
  allAAAStadiumGuides,
  allAAStadiumGuides,
  allAPlusStadiumGuides,
  allSingleAStadiumGuides,
  getStadiumGuide,
} from '../index';
import { MILB_FIELD_DIRECTIONS } from '../../milbOrientationMeasurements';
import { ALL_UNIFIED_VENUES } from '../../unifiedVenues';
import { StadiumGuide } from '../../stadiumGuides';

const milbVenues = ALL_UNIFIED_VENUES.filter((venue) => venue.league === 'MiLB');

const FORMER_RELOCATED_BALLPARKS = [
  "Smith's Ballpark",
  'John Thurman Field',
  'Five County Stadium',
  'The Diamond',
  'AT&T Field',
  'Ron Tonkin Field',
  'Smokies Stadium',
  'Trustmark Park',
];

const STALE_RENAMED_TERMS = [
  'State Mutual Stadium',
  'MGM Park',
  'Riverfront Stadium',
  'Rome Braves',
  'Salem Red Sox',
  'Oklahoma City Dodgers',
  'Oklahoma City Baseball Club',
  'Modesto Nuts',
  'Carolina Mudcats',
  'Tennessee Smokies',
  'Mississippi Braves',
];

const BANNED_BOILERPLATE_STRINGS = [
  'Best views but most expensive',
  'Great for groups',
  'Happy hour: Thursdays',
  'Dollar beers: Thursdays',
  'Secret menu at concessions',
  'Suburban location with nearby amenities',
  'affiliate since 2000',
  'Local craft selections',
];

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function renderedProseWordCount(guide: StadiumGuide): number {
  const proseParts = [
    guide.overview.description,
    guide.neighborhood.description,
    ...guide.seatingGuide.tips.map((t) => t.tip),
    ...guide.gameDay.tips.map((t) => t.description),
  ];
  return countWords(proseParts.join(' '));
}

function guideProseCorpus(guide: StadiumGuide): string {
  // Exclude `guide.id` (URL slug preserved for canonical routing on relocated franchises like modesto-nuts).
  const { id: _ignoredId, ...rest } = guide;
  return JSON.stringify(rest);
}

describe('MiLB stadium guides quality & unifiedVenues parity', () => {
  it('provides a guide for all 120 MiLB venues with 0 missing and 0 orphans', () => {
    expect(milbVenues).toHaveLength(120);

    const missing = milbVenues.filter((v) => !getStadiumGuide(v.id)).map((v) => v.id);
    expect(missing).toEqual([]);

    const allMilbGuideIds = new Set([
      ...Object.keys(allAAAStadiumGuides),
      ...Object.keys(allAAStadiumGuides),
      ...Object.keys(allAPlusStadiumGuides),
      ...Object.keys(allSingleAStadiumGuides),
    ]);
    const unifiedIds = new Set(milbVenues.map((v) => v.id));
    const orphans = [...allMilbGuideIds].filter((id) => !unifiedIds.has(id));
    expect(orphans).toEqual([]);
    expect(allMilbGuideIds.size).toBe(120);
  });

  it('places every MiLB guide in the file matching its unifiedVenues level (30/30/30/30)', () => {
    expect(Object.keys(allAAAStadiumGuides)).toHaveLength(30);
    expect(Object.keys(allAAStadiumGuides)).toHaveLength(30);
    expect(Object.keys(allAPlusStadiumGuides)).toHaveLength(30);
    expect(Object.keys(allSingleAStadiumGuides)).toHaveLength(30);

    const byLevel = {
      AAA: allAAAStadiumGuides,
      AA: allAAStadiumGuides,
      'A+': allAPlusStadiumGuides,
      A: allSingleAStadiumGuides,
    };

    for (const venue of milbVenues) {
      const levelMap = byLevel[venue.level as keyof typeof byLevel];
      expect(levelMap[venue.id]).toBeDefined();
    }
  });

  it('matches unifiedVenues name, team, opened year, capacity, and city on all 120 MiLB guides', () => {
    const mismatches: string[] = [];
    for (const venue of milbVenues) {
      const guide = getStadiumGuide(venue.id)!;
      if (guide.name !== venue.name) mismatches.push(`${venue.id}: name "${guide.name}" !== "${venue.name}"`);
      if (guide.team !== venue.team) mismatches.push(`${venue.id}: team "${guide.team}" !== "${venue.team}"`);
      if (venue.opened && guide.opened !== venue.opened) {
        mismatches.push(`${venue.id}: opened ${guide.opened} !== ${venue.opened}`);
      }
      if (venue.capacity && guide.capacity !== venue.capacity) {
        mismatches.push(`${venue.id}: capacity ${guide.capacity} !== ${venue.capacity}`);
      }
      const addressLower = guide.transportation.address.toLowerCase();
      if (!addressLower.includes(venue.city.toLowerCase())) {
        mismatches.push(`${venue.id}: address "${guide.transportation.address}" missing city "${venue.city}"`);
      }
    }
    expect(mismatches).toEqual([]);
  });

  it('contains zero former relocated ballpark names or stale renamed team/stadium names', () => {
    const violations: string[] = [];
    const allStale = [...FORMER_RELOCATED_BALLPARKS, ...STALE_RENAMED_TERMS];

    for (const venue of milbVenues) {
      const guide = getStadiumGuide(venue.id)!;
      const text = guideProseCorpus(guide).toLowerCase();
      for (const stale of allStale) {
        if (text.includes(stale.toLowerCase())) {
          violations.push(`${venue.id}: contains stale term "${stale}"`);
        }
      }
    }
    expect(violations).toEqual([]);
  });

  it('keeps relocated parks free of former cities (Salt Lake City, Modesto, Zebulon)', () => {
    expect(guideProseCorpus(getStadiumGuide('salt-lake-bees')!).toLowerCase()).not.toContain('salt lake city');
    expect(guideProseCorpus(getStadiumGuide('modesto-nuts')!).toLowerCase()).not.toContain('modesto');
    expect(guideProseCorpus(getStadiumGuide('carolina-mudcats')!).toLowerCase()).not.toContain('zebulon');
  });

  it('has zero verbatim concessions.signature vs concessions.local duplicates across all 120 guides', () => {
    const duplicates: string[] = [];
    for (const venue of milbVenues) {
      const guide = getStadiumGuide(venue.id)!;
      const sigSet = new Set(guide.concessions.signature.map((item) => item.trim().toLowerCase()));
      for (const localItem of guide.concessions.local) {
        if (sigSet.has(localItem.trim().toLowerCase())) {
          duplicates.push(`${venue.id}: "${localItem}"`);
        }
      }
    }
    expect(duplicates).toEqual([]);
  });

  it('has zero banned scaled-content boilerplate strings, fabricated Home Plate Club entries, or Thursday happy-hour claims', () => {
    const violations: string[] = [];
    for (const venue of milbVenues) {
      const guide = getStadiumGuide(venue.id)!;
      const corpus = guideProseCorpus(guide);
      const lower = corpus.toLowerCase();

      for (const banned of BANNED_BOILERPLATE_STRINGS) {
        if (lower.includes(banned.toLowerCase())) {
          violations.push(`${venue.id}: contains banned boilerplate "${banned}"`);
        }
      }

      if (
        guide.seatingGuide.tips.some(
          (t) =>
            (t.section.toLowerCase() === 'behind home plate' && /best views but most expensive/i.test(t.tip)) ||
            (t.section.toLowerCase() === 'upper deck' && /great for groups/i.test(t.tip)),
        )
      ) {
        violations.push(`${venue.id}: contains banned seating tip boilerplate`);
      }

      if (
        guide.gameDay.tips.some(
          (t) => (/happy hour|dollar beers/i.test(t.title) && /thursday/i.test(t.description)),
        )
      ) {
        violations.push(`${venue.id}: contains fabricated Thursday happy-hour / dollar-beer claim`);
      }

      if (guide.seatingGuide.premiumSeating.clubs.some((c) => c.name.trim().toLowerCase() === 'home plate club')) {
        violations.push(`${venue.id}: contains generic fabricated "Home Plate Club"`);
      }

      if ((guide.overview.renovations ?? []).some((r) => r.year > 2026)) {
        violations.push(`${venue.id}: contains fabricated future renovation year`);
      }
      if ((guide.history.timeline ?? []).some((e) => e.year > 2026)) {
        violations.push(`${venue.id}: contains fabricated future timeline year`);
      }
    }
    expect(violations).toEqual([]);
  });

  it('meets a >=120-word grounded prose floor on all 30 AAA guides (and all 120 MiLB guides)', () => {
    const thinAAA: string[] = [];
    const thinAny: string[] = [];

    for (const venue of milbVenues) {
      const guide = getStadiumGuide(venue.id)!;
      const words = renderedProseWordCount(guide);
      if (venue.level === 'AAA' && words < 120) {
        thinAAA.push(`${venue.id}: ${words} words`);
      }
      if (words < 120) {
        thinAny.push(`${venue.id}: ${words} words`);
      }
    }

    expect(thinAAA).toEqual([]);
    expect(thinAny).toEqual([]);
  });

  it('never cites placeholder 65° orientation on the 6 unverified-orientation parks', () => {
    const unverified = milbVenues.filter((v) => MILB_FIELD_DIRECTIONS[v.id]?.method === 'unverified');
    expect(unverified).toHaveLength(6);
    for (const venue of unverified) {
      const guide = getStadiumGuide(venue.id)!;
      // Only check orientation mentions ("65°" coupled with compass/orientation/bearing, not solar altitude like Hillsboro's 65° July noon sun!)
      expect(guide.overview.description).not.toMatch(/65°\s*\(|orientation.*65°|65°.*bearing|65°.*axis/i);
      expect(guide.overview.description).toMatch(/pending.*survey|not yet been measured/i);
    }
  });
});

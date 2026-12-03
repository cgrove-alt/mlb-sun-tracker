import { getStadiumGuide } from '..';
import { MILB_FIELD_DIRECTIONS } from '../../milbOrientationMeasurements';
import { ALL_UNIFIED_VENUES } from '../../unifiedVenues';
import { dayGameShadeSides, SEASON_SUNDAYS, shadeSides } from '../../../utils/shadeSide';
import { calendarDateAndTimeToUTC } from '../../../utils/stadiumTime';

const SIDE = /(first|third)[ -]base|(left|right|center) field|outfield|bleacher|behind home|box seats \d|sections? \d/i;
const SECTION_NUM = /box seats \d|sections? \d/i;
const SUN = /shade|shadow|\bsun\b|sunny|day games?\b/i;
/** A roof is shade whichever way the park faces. */
const ROOF = /covered/i;

const milbVenues = ALL_UNIFIED_VENUES.filter((venue) => venue.league === 'MiLB');

const guides = milbVenues.flatMap((venue) => {
  const guide = getStadiumGuide(venue.id);
  return guide ? [[venue.id, venue, guide] as const] : [];
});

function shownStrings(guide: NonNullable<ReturnType<typeof getStadiumGuide>>): string[] {
  return [
    guide.overview.description,
    ...guide.overview.highlights,
    ...guide.overview.uniqueFeatures,
    ...guide.seatingGuide.premiumSeating.clubs.flatMap((club) => [club.name, club.access, ...club.perks]),
    ...guide.seatingGuide.tips.map((tip) => `${tip.section}: ${tip.tip} (${tip.category})`),
    ...guide.seatingGuide.budgetOptions,
    ...guide.gameDay.tips.map((tip) => `${tip.title}: ${tip.description} (${tip.category})`),
    ...guide.proTips.insiderTips,
    ...guide.proTips.bestValue,
    ...guide.proTips.hiddenGems,
    ...guide.proTips.avoidThese,
  ];
}

describe('MiLB guide text', () => {
  it('covers all 120 MiLB parks', () => expect(guides).toHaveLength(120));

  // MiLB has no section maps, so no shown text may tie numbered sections/boxes to sun or shade.
  it.each(guides)('%s: no shown text ties numbered sections to sun or shade', (_id, _venue, guide) => {
    const shown = shownStrings(guide);
    expect(shown.filter((text) => SECTION_NUM.test(text) && SUN.test(text) && !ROOF.test(text))).toEqual([]);
  });

  // Unverified parks (pending aerial survey) must never tie any side of the park to sun or shade.
  const unverifiedGuides = guides.filter(([id]) => MILB_FIELD_DIRECTIONS[id]?.method === 'unverified');
  it('checks all 6 unverified-orientation MiLB parks', () => expect(unverifiedGuides).toHaveLength(6));
  it.each(unverifiedGuides)('%s (unverified): no shown text ties a side of the park to sun or shade', (_id, _venue, guide) => {
    const shown = shownStrings(guide);
    expect(shown.filter((text) => SIDE.test(text) && SUN.test(text) && !ROOF.test(text))).toEqual([]);
  });

  // Measured parks may give NREL-computed side shade guidance, and every side mentioned alongside
  // sun/shade must actually appear in the venue's computed 1:05 PM, 4:05 PM, or 7:05 PM shade sides.
  const measuredGuides = guides.filter(([id]) => MILB_FIELD_DIRECTIONS[id]?.method !== 'unverified');
  it.each(measuredGuides)('%s (measured): any side shade claim matches NREL SPA shade sides', (_id, venue, guide) => {
    const day = dayGameShadeSides(venue);
    const late = shadeSides(venue, SEASON_SUNDAYS.map((d) => calendarDateAndTimeToUTC(d, 16, 5, venue.timezone))) ?? [];
    const eve = shadeSides(venue, SEASON_SUNDAYS.map((d) => calendarDateAndTimeToUTC(d, 19, 5, venue.timezone))) ?? [];
    const validSides = new Set([...day, ...late, ...eve]);

    const sideChecks: Array<{ label: string; pattern: RegExp }> = [
      { label: 'first base side', pattern: /first[ -]base/i },
      { label: 'third base side', pattern: /third[ -]base/i },
      { label: 'seating behind home plate', pattern: /behind home/i },
    ];

    const violations: string[] = [];
    for (const text of shownStrings(guide)) {
      if (!SUN.test(text) || ROOF.test(text)) continue;
      for (const { label, pattern } of sideChecks) {
        if (pattern.test(text) && !validSides.has(label)) {
          violations.push(`mentions "${label}" which is never a shaded side (${[...validSides].join(', ') || 'none'}): ${text}`);
        }
      }
    }
    expect(violations).toEqual([]);
  });
});

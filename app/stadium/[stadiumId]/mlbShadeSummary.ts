/**
 * Pure server-side summary of an MLB ballpark's shade across representative
 * summer start times (1:05 PM, 4:05 PM, 7:05 PM), plus a single source of
 * truth for park-specific FAQs rendered both visibly and as FAQPage JSON-LD.
 */
import type { Stadium } from '../../../src/data/stadiums';
import type { DetailedSection } from '../../../src/types/stadium-complete';
import type { UnifiedVenue } from '../../../src/data/unifiedVenues';
import { parkGameShade } from '../../../src/utils/parkShade';
import { getOrientationPrecision } from '../../../src/data/stadiumOrientationProvenance';
import { stadiumLocalToUTC } from '../../../src/utils/stadiumTime';
import { statusFor } from '../../../src/utils/shadeEngine';
import { dayGameShadeSides } from '../../../src/utils/shadeSide';
import { compassPoint } from '../../../src/utils/compass';
import { shortTeamName } from '../../../src/utils/pageMetadata';
import type { Confidence, SectionGameShade } from '../../../src/utils/gameShade';
import type { KickoffSunSides } from '../../../src/utils/nflSunSide';

export interface MlbShadeWindowRow {
  label: string;
  firstPitchLocal: string;
  shadedSummary: string;
  confidenceLabel: string;
  sunExposedSummary: string;
  shadedCount: number;
  totalRated: number;
}

export interface MlbSsrShadeSummary {
  referenceDateLabel: string;
  profiled: boolean;
  dayShadeSides: string[];
  summaryParagraph: string;
  metaDescription: string;
  articleDescription: string;
  windows: MlbShadeWindowRow[];
}

export interface StadiumFaqItem {
  question: string;
  answer: string;
}

const REFERENCE_SUMMER_DATE = '2026-07-15';
const REFERENCE_SUMMER_LABEL = 'mid-July (July 15)';

const CONFIDENCE_RANK: Record<Confidence, number> = { high: 2, medium: 1, low: 0 };

function meanShade(section: SectionGameShade): number {
  if (!section.samples.length) return 0;
  return section.samples.reduce((sum, s) => sum + s.shadedFraction, 0) / section.samples.length;
}

function summarizeByTier(sections: SectionGameShade[], maxTiers = 3, maxIdsPerTier = 4): string {
  const byTier = new Map<string, string[]>();
  for (const s of sections) {
    const list = byTier.get(s.tierLabel) ?? [];
    if (list.length < maxIdsPerTier) {
      list.push(s.sectionId);
      byTier.set(s.tierLabel, list);
    }
  }
  const parts: string[] = [];
  for (const [tierLabel, ids] of Array.from(byTier.entries()).slice(0, maxTiers)) {
    parts.push(`${tierLabel} (e.g., Sec. ${ids.join(', ')})`);
  }
  return parts.join('; ');
}

function formatConfidenceSummary(sections: SectionGameShade[], profiled: boolean): string {
  if (!sections.length) return profiled ? 'High–Medium' : 'Low (estimated stands)';
  const counts: Record<Confidence, number> = { high: 0, medium: 0, low: 0 };
  for (const s of sections) counts[s.confidence] += 1;
  if (counts.high > 0 && counts.medium === 0 && counts.low === 0) return 'High';
  if (counts.high > 0 && counts.medium > 0) return 'High–Medium';
  if (counts.high > 0) return 'High';
  if (counts.medium > 0) return 'Medium';
  return profiled ? 'Low' : 'Low (estimated stands)';
}

function computeWindowRow(
  stadium: Stadium,
  sections: readonly DetailedSection[],
  label: string,
  time24: string,
  firstPitchLocal: string,
  precisionDeg: number,
): MlbShadeWindowRow {
  const firstPitch = stadiumLocalToUTC(REFERENCE_SUMMER_DATE, time24, stadium.timezone);
  const result = parkGameShade(stadium, sections, firstPitch, precisionDeg);
  const fanSections = result.sections.filter((s) => s.tier !== 'suite' && s.tier !== 'wheelchair');
  const totalRated = fanSections.length;

  const sunDownAllGame = result.sun.every((s) => s.altitudeDeg <= 0);
  if (stadium.roof === 'fixed') {
    return {
      label,
      firstPitchLocal,
      shadedSummary: 'All seating sections (permanent fixed roof)',
      confidenceLabel: 'High',
      sunExposedSummary: 'None — entire seating bowl is covered',
      shadedCount: totalRated,
      totalRated,
    };
  }

  if (sunDownAllGame) {
    return {
      label,
      firstPitchLocal,
      shadedSummary: 'Every section — sun is below the horizon',
      confidenceLabel: 'High',
      sunExposedSummary: 'None',
      shadedCount: totalRated,
      totalRated,
    };
  }

  // Prefer High/Medium confidence shaded sections; fall back cleanly to Low
  // when a park uses estimated/unprofiled stand geometry.
  const shadedAllOrMostly = fanSections
    .filter((s) => statusFor(meanShade(s)) === 'shaded')
    .sort((a, b) => meanShade(b) - meanShade(a) || CONFIDENCE_RANK[b.confidence] - CONFIDENCE_RANK[a.confidence]);

  const partialShade = fanSections
    .filter((s) => statusFor(meanShade(s)) === 'partial')
    .sort((a, b) => meanShade(b) - meanShade(a) || CONFIDENCE_RANK[b.confidence] - CONFIDENCE_RANK[a.confidence]);

  const confidentShaded = shadedAllOrMostly.filter((s) => s.confidence !== 'low');
  const topShadedPool = confidentShaded.length > 0
    ? confidentShaded
    : shadedAllOrMostly.length > 0
    ? shadedAllOrMostly
    : partialShade;

  const fullSunSections = fanSections
    .filter((s) => s.samples.every((sample) => sample.status === 'sun'))
    .sort((a, b) => CONFIDENCE_RANK[b.confidence] - CONFIDENCE_RANK[a.confidence]);

  const sunExposedPool = fullSunSections.length > 0
    ? fullSunSections
    : fanSections
        .filter((s) => statusFor(meanShade(s)) === 'sun')
        .sort((a, b) => meanShade(a) - meanShade(b));

  const sunSetsDuringGame = result.sun.some((s) => s.altitudeDeg <= 0) && result.sun[0].altitudeDeg > 0;

  let shadedSummary: string;
  if (shadedAllOrMostly.length > 0) {
    const tierList = summarizeByTier(topShadedPool, 3, 4);
    const pct = totalRated > 0 ? Math.round((shadedAllOrMostly.length / totalRated) * 100) : 0;
    shadedSummary = `${tierList} (${pct}% of rated sections average mostly shaded${sunSetsDuringGame ? '; full bowl shaded after sunset' : ''})`;
  } else if (partialShade.length > 0) {
    shadedSummary = `Partial shade in back/covered rows: ${summarizeByTier(partialShade, 2, 4)}`;
  } else {
    shadedSummary = 'Minimal open-air shade; covered back rows and concourses offer best shelter';
  }

  const sunExposedSummary = sunExposedPool.length > 0
    ? summarizeByTier(sunExposedPool, 2, 4)
    : sunSetsDuringGame
    ? 'Brief early-inning sun before sunset'
    : 'Few sections stay in direct sun all game';

  const confidenceLabel = formatConfidenceSummary(topShadedPool.slice(0, 12), result.profiled);

  return {
    label,
    firstPitchLocal,
    shadedSummary,
    confidenceLabel,
    sunExposedSummary,
    shadedCount: shadedAllOrMostly.length,
    totalRated,
  };
}

function pickMetaCandidate(candidates: readonly string[], maxLen = 155): string {
  for (const candidate of candidates) {
    if (candidate.length <= maxLen) return candidate;
  }
  return candidates[candidates.length - 1];
}

function inlineSentenceClause(text: string): string {
  if (/^(Partial shade|Minimal open-air shade|Brief early-inning|Few sections|Every section)\b/.test(text)) {
    return text.charAt(0).toLowerCase() + text.slice(1);
  }
  return text;
}

export function computeMlbSsrShadeSummary(
  stadium: Stadium,
  sections: readonly DetailedSection[],
): MlbSsrShadeSummary {
  const precisionDeg = getOrientationPrecision(stadium.id);
  const dayShadeSides = stadium.roof === 'fixed' ? [] : dayGameShadeSides(stadium);
  const direction = compassPoint(stadium.orientation);

  const windows: MlbShadeWindowRow[] = [
    computeWindowRow(stadium, sections, 'Day game', '13:05', '1:05 PM', precisionDeg),
    computeWindowRow(stadium, sections, 'Late afternoon', '16:05', '4:05 PM', precisionDeg),
    computeWindowRow(stadium, sections, 'Night game', '19:05', '7:05 PM', precisionDeg),
  ];

  const isDome = stadium.roof === 'fixed';
  const isRetractable = stadium.roof === 'retractable';
  const firstResult = parkGameShade(
    stadium,
    sections,
    stadiumLocalToUTC(REFERENCE_SUMMER_DATE, '13:05', stadium.timezone),
    precisionDeg,
  );

  const sidePhrase = dayShadeSides.length === 2
    ? `the ${dayShadeSides[0]} and ${dayShadeSides[1]}`
    : dayShadeSides.length === 1
    ? `the ${dayShadeSides[0]}`
    : 'covered rows under upper decks and roofs';
  const shadeVerb = dayShadeSides.length === 1 ? 'shades' : 'shade';
  const shortTeam = shortTeamName(stadium.team);

  let summaryParagraph: string;
  let metaDescription: string;
  let articleDescription: string;

  if (isDome) {
    summaryParagraph = `${stadium.name} (${stadium.city}, ${stadium.state}) has a permanent fixed roof, keeping every seat for ${stadium.team} home games out of direct sunlight at any start time.`;
    articleDescription = summaryParagraph;
    metaDescription = pickMetaCandidate([
      `${stadium.name} has a fixed roof shading every seat for ${stadium.team} games. Check sections, layout, and game-day tips on The Shadium.`,
      `${stadium.name} (${shortTeam}) has a fixed roof shading every seat. Check sections, layout, and game-day tips on The Shadium.`,
      `${stadium.name} (${shortTeam}) has a fixed roof shading every seat at any start time.`,
    ]);
  } else {
    const roofLead = isRetractable
      ? `${stadium.name} has a retractable roof — when closed every seat is shaded, and when open `
      : `${stadium.name} faces ${direction} (${stadium.orientation}° from home plate to center field), so `;

    const dayBestInline = inlineSentenceClause(windows[0].shadedSummary);
    summaryParagraph = `${roofLead}for summer day games ${sidePhrase} generally ${shadeVerb} earliest as the sun moves west. In a typical ${REFERENCE_SUMMER_LABEL} 1:05 PM start, the shadiest options include ${dayBestInline}. For 7:05 PM night games, the sun drops low early and sets during play. Pick your specific ${stadium.team} home game above for inning-by-inning section shade.`;

    articleDescription = isRetractable
      ? `Shaded seats at ${stadium.name} (${stadium.team}): roof closed shades every seat; when open, ${sidePhrase} ${shadeVerb} earliest for day games. Check any ${stadium.team} home game to see every section in sun or shade, inning by inning.`
      : `Shaded seats at ${stadium.name} (${stadium.team}): ${sidePhrase} ${shadeVerb} earliest for day games. Check any ${stadium.team} home game to see every section in sun or shade, inning by inning.`;

    if (isRetractable) {
      const shortLead = dayShadeSides[0]
        ? `${dayShadeSides[0]} shades earliest`
        : 'covered rows stay shaded';
      metaDescription = pickMetaCandidate([
        `Shaded seats at ${stadium.name} (${stadium.team}): full shade with roof closed; when open, ${shortLead}. Check by inning.`,
        `Shaded seats at ${stadium.name} (${shortTeam}): full shade with roof closed; when open, ${shortLead}. Check by inning.`,
        `${stadium.name} (${shortTeam}): roof closed shades all; when open, ${shortLead}. Check shade by inning.`,
        `${stadium.name} (${shortTeam}): roof closed shades all; when open, ${shortLead}.`,
      ]);
    } else {
      const shortSide = dayShadeSides[0]
        ? `${dayShadeSides[0]} shades earliest for day games.`
        : 'covered rows stay shaded all game.';
      metaDescription = pickMetaCandidate([
        `Shaded seats at ${stadium.name} (${stadium.team}): ${shortSide} Check section shade by inning.`,
        `Shaded seats at ${stadium.name} (${shortTeam}): ${shortSide} Check section shade by inning.`,
        `${stadium.name} (${shortTeam}): ${shortSide} Check section shade by inning.`,
        `${stadium.name} (${shortTeam}): ${shortSide}`,
      ]);
    }
  }

  return {
    referenceDateLabel: REFERENCE_SUMMER_LABEL,
    profiled: firstResult.profiled,
    dayShadeSides,
    summaryParagraph,
    metaDescription,
    articleDescription,
    windows,
  };
}

export function buildMlbStadiumFaqs(stadium: Stadium, summary: MlbSsrShadeSummary): StadiumFaqItem[] {
  const isDome = stadium.roof === 'fixed';
  const isRetractable = stadium.roof === 'retractable';
  const sideText = summary.dayShadeSides.length
    ? `the ${summary.dayShadeSides.join(' and ')}`
    : 'rows beneath upper decks and roofs';
  const shadeVerb = summary.dayShadeSides.length === 1 ? 'shades' : 'shade';
  const dayBestInline = inlineSentenceClause(summary.windows[0].shadedSummary);
  const daySunInline = inlineSentenceClause(summary.windows[0].sunExposedSummary);
  const nightShadeInline = inlineSentenceClause(summary.windows[2].shadedSummary);

  return [
    {
      question: `Where are the best shaded seats at ${stadium.name}?`,
      answer: isDome
        ? `${stadium.name} has a fixed roof, so every seat is out of direct sun for any ${stadium.team} game.`
        : isRetractable
        ? `When ${stadium.name}'s retractable roof is closed, every seat is shaded. With the roof open for a summer 1:05 PM start, the shadiest areas include ${dayBestInline}. Pick your specific game above for inning-by-inning section shade.`
        : `For a summer 1:05 PM game at ${stadium.name}, ${sideText} ${shadeVerb} earliest and the shadiest areas include ${dayBestInline}. Pick your specific ${stadium.team} home game above to check any section inning by inning.`,
    },
    {
      question: `Which sections at ${stadium.name} stay in the sun during day games?`,
      answer: isDome
        ? `No seats at ${stadium.name} receive direct outdoor sunlight because the seating bowl is fully enclosed by a fixed roof.`
        : `For a typical mid-July 1:05 PM game at ${stadium.name}, the most sun-exposed open areas include ${daySunInline}. Later 4:05 PM starts shift shade further across the stands as the sun drops.`,
    },
    {
      question: `How does shade change for 4:05 PM and 7:05 PM games at ${stadium.name}?`,
      answer: isDome
        ? `Start time does not affect sun exposure inside ${stadium.name} because of its fixed roof.`
        : `At a 4:05 PM start, the sun is lower in the west: ${summary.windows[1].shadedSummary}. At a 7:05 PM night game, ${nightShadeInline}.`,
    },
    {
      question: `Are rows under upper decks and roofs modeled at ${stadium.name}?`,
      answer: isDome
        ? `Yes — ${stadium.name}'s permanent roof covers the entire seating bowl.`
        : `Yes. Overhangs from upper decks and roofs are built into The Shadium's map of ${stadium.name}, so covered back rows show as shaded even at midday. Each section also displays a High, Medium, or Low confidence rating.`,
    },
  ];
}

export function buildNonMlbStadiumFaqs(
  venue: UnifiedVenue,
  options: { nflSunSides?: KickoffSunSides; milbShadeSides?: string[] },
): StadiumFaqItem[] {
  const { nflSunSides, milbShadeSides = [] } = options;
  const isDome = venue.roof === 'fixed';
  const isRetractable = venue.roof === 'retractable';

  let bestShadeAnswer: string;
  if (isDome) {
    if (venue.roofTranslucency === 'translucent-open-sides') {
      bestShadeAnswer = `${venue.name} has a translucent ETFE canopy with open sides rather than an opaque dome. ${venue.sunGlareNote ?? 'Overhead sunlight is diffused while low afternoon sun can enter through the open sides.'}`;
    } else if (venue.roofTranslucency === 'translucent') {
      bestShadeAnswer = `${venue.name} has a translucent ETFE roof rather than a solid opaque dome. ${venue.sunGlareNote ?? 'Direct sunburn is reduced, though diffused daylight and glass glare still enter the bowl.'}`;
    } else {
      bestShadeAnswer = `${venue.name} has a fixed roof covering the seating bowl for ${venue.team} games. Check the sun summary above for seating layout and game-day tips.`;
    }
  } else if (venue.league === 'NFL' && nflSunSides) {
    const primarySide = nflSunSides.hostsEarlySlot === false ? nflSunSides.late : nflSunSides.early;
    const kickoffSlotLabel = nflSunSides.hostsEarlySlot === false
      ? (nflSunSides.lateLabel ?? nflSunSides.earlyLabel ?? 'afternoon')
      : (nflSunSides.earlyLabel ?? '1:00 PM');
    const earlyText = primarySide.clear
      ? `the ${primarySide.shadedSideline} sideline has the sun at its back and shades first`
      : primarySide.shadedEndZone
      ? `the sun runs along the field while the ${primarySide.shadedEndZone} end zone has the sun at its back`
      : `the sun runs along the length of the field, making seats under an overhang the surest shade`;
    const roofPrefix = isRetractable
      ? (venue.sunGlareNote
          ? `With the roof closed, overhead sun at ${venue.name} is blocked, though ${venue.sunGlareNote.charAt(0).toLowerCase()}${venue.sunGlareNote.slice(1)} With it open, `
          : `With the roof closed, every seat at ${venue.name} is shaded. With it open, `)
      : '';
    bestShadeAnswer = `${roofPrefix}for a ${kickoffSlotLabel} kickoff at ${venue.name}, ${earlyText}. Use the game lookup above to check your exact ${venue.team} kickoff date and time.`;
  } else if (venue.league === 'NFL') {
    bestShadeAnswer = isRetractable
      ? `With the retractable roof closed, every seat at ${venue.name} is shaded. When open, choose seats under an upper-deck overhang or club cover, and check your specific game time in the lookup tool above.`
      : `Seats under upper-deck overhangs and club canopies stay out of the sun longest at ${venue.name}. Use the game lookup above to check sun angles for your kickoff.`;
  } else if (milbShadeSides.length > 0) {
    const tendVerb = milbShadeSides.length === 1 ? 'tends' : 'tend';
    bestShadeAnswer = `For a typical 1:05 PM day game at ${venue.name}, the ${milbShadeSides.join(' and ')} ${tendVerb} to shade first based on the ballpark's compass orientation (${compassPoint(venue.orientation)}). Pick your ${venue.team} game above to check evening or afternoon sun.`;
  } else {
    bestShadeAnswer = `For daytime ${venue.team} games at ${venue.name}, the sun sits behind the outfield for much of the afternoon, so seats under a roof, press-box overhang, or covered concourse provide the most reliable shade.`;
  }

  return [
    {
      question: `Where are the best shaded seats at ${venue.name}?`,
      answer: bestShadeAnswer,
    },
    {
      question: `How can I check shade for a specific ${venue.team} game at ${venue.name}?`,
      answer: `Use the game lookup tool at the top of this page to select an upcoming ${venue.team} home game or enter any custom date and start time. You can also open the full stadium finder for live weather forecasts.`,
    },
    {
      question: `Does ${venue.name} have a roof or covered seating?`,
      answer: isDome
        ? `${venue.name} has a fixed roof covering the seating bowl.`
        : isRetractable
        ? `${venue.name} has a retractable roof. When closed, the bowl is shaded; teams decide roof status on game day based on weather.`
        : `${venue.name} is an open-air stadium (${venue.city}, ${venue.state}). Overhead coverage is limited to rows beneath upper decks, press boxes, or canopies.`,
    },
  ];
}

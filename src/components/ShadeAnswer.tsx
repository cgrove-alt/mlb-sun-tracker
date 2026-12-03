import Link from 'next/link';
import { EARLY_SEASON_DATE, type FieldSunSide, type KickoffSunSides, type NflGameShade } from '../utils/nflSunSide';
import type { GameShade } from '../utils/shadeSide';
import type { UnifiedVenue } from '../data/unifiedVenues';
import { RoofFixedIcon, ShadeHalfIcon } from './Icons';

const boxStyle = {
  display: 'flex',
  alignItems: 'flex-start',
  gap: '12px',
  margin: '1rem auto 1.25rem',
  maxWidth: '1200px',
  padding: '1rem 1.25rem',
  borderRadius: 'var(--radius-md, 10px)',
  border: '1px solid var(--brand-100, #E8F1FC)',
  borderLeft: '4px solid var(--accent-700, #15437D)',
  background: 'var(--brand-50, #F3F8FE)',
  color: 'var(--ink-900, #0B1220)',
  lineHeight: 1.6,
  boxSizing: 'border-box',
} as const;

const badgeStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '34px',
  height: '34px',
  borderRadius: '10px',
  background: 'var(--brand-100, #E8F1FC)',
  color: 'var(--accent-700, #15437D)',
  flexShrink: 0,
  marginTop: '1px',
} as const;

const linkStyle = {
  color: 'var(--brand-700, #15437D)',
  fontWeight: 600,
  textDecoration: 'underline',
} as const;

const endZoneToo = ({ shadedEndZone }: FieldSunSide) =>
  shadedEndZone ? ` The ${shadedEndZone} end zone has the sun at its back too.` : '';

const lowerFirst = (text: string) => (text ? `${text.charAt(0).toLowerCase()}${text.slice(1)}` : text);

function formatSampleDate(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(Date.UTC(y, m - 1, d, 12)));
}

function kickoffSentence(opening: string, name: string, side: FieldSunSide) {
  return side.clear ? (
    <>
      For {opening} at <strong>{name}</strong>, the sun is on the {side.shadedSideline} side
      of the field, so seats on the <strong>{side.shadedSideline} sideline</strong> have it at their
      backs and get shade first, starting with the upper rows and seats under an overhang.
      {endZoneToo(side)} The {side.sunnySideline} sideline and the {side.sunFacingEndZone} end zone
      face the sun.
    </>
  ) : (
    <>
      For {opening} at <strong>{name}</strong>, the sun moves along the length of the field,
      so neither sideline has a clear edge.{' '}
      {side.shadedEndZone ? (
        <>
          Seats in the <strong>{side.shadedEndZone} end zone</strong> have it at their backs and get
          shade first, and the {side.sunFacingEndZone} end zone faces the sun. Seats under an overhang
          are the surest shade.
        </>
      ) : (
        <>
          The {side.sunFacingEndZone} end zone faces the sun; seats under an overhang are the surest
          shade.
        </>
      )}
    </>
  );
}

function nightSentence(nightAfterSunset: boolean, nightLabel: string | undefined, nightSide: FieldSunSide | null | undefined): string {
  if (nightAfterSunset) {
    return nightLabel ? ` Night games (${nightLabel}) kick off after sunset.` : ' Night games kick off after sunset.';
  }
  if (!nightSide) return '';
  const slot = nightLabel ? `${nightLabel} prime-time` : 'prime-time';
  if (nightSide.clear) {
    return ` Early-season ${slot} kickoffs start before sunset, with the ${nightSide.shadedSideline} sideline shading first.${endZoneToo(nightSide)}`;
  }
  return ` Early-season ${slot} kickoffs start before sunset, with the sun running along the field${nightSide.shadedEndZone ? ` and behind the ${nightSide.shadedEndZone} end zone` : ''}.`;
}

function laterKickoffs(
  early: FieldSunSide,
  late: FieldSunSide,
  nightAfterSunset: boolean,
  lateLabel?: string,
  nightLabel?: string,
  nightSide?: FieldSunSide | null,
) {
  const slot = lateLabel ?? '4:25 PM';
  const lateText = !late.clear
    ? `For a ${slot} kickoff the sun runs along the field${late.shadedEndZone ? `, and the ${late.shadedEndZone} end zone has it at its back` : ''}.`
    : late.shadedSideline === early.shadedSideline && early.clear
      ? `For a ${slot} kickoff it's the same ${late.shadedSideline} sideline, with more of it in shade as the sun drops.${endZoneToo(late)}`
      : `For a ${slot} kickoff the ${late.shadedSideline} sideline shades first.${endZoneToo(late)}`;
  return `${lateText}${nightSentence(nightAfterSunset, nightLabel, nightSide)}`;
}

function retractableRoofPrefix(sunGlareNote?: string) {
  if (sunGlareNote) {
    return <>With the roof closed, overhead sun is blocked, though {lowerFirst(sunGlareNote)} With it open: </>;
  }
  return <>With the roof closed, every seat is shaded. With it open: </>;
}

function canopyNote(canopyCoveragePct?: number): string {
  if (!canopyCoveragePct) return '';
  return ` A permanent canopy covers about ${canopyCoveragePct}% of seats, giving extra overhead shade beyond the sideline angle.`;
}

function AnswerShell({
  name,
  isFixed,
  children,
}: {
  name: string;
  isFixed?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      className="shade-answer shade-answer-speakable"
      aria-label={`Where are the shaded seats at ${name}?`}
      style={boxStyle}
    >
      <span style={badgeStyle} aria-hidden="true">
        {isFixed ? <RoofFixedIcon size={18} /> : <ShadeHalfIcon size={18} />}
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>{children}</div>
    </section>
  );
}

/**
 * Answer-first shade summary at the top of NFL and MiLB venue pages. The
 * advice comes from the sun's path over the field (`nflSunSide.ts`,
 * `shadeSide.ts`), worked out on the server so the sun-position code stays out
 * of the page's JavaScript. MLB pages use the shade finder instead.
 *
 * The finder passes `milbGame` or `nflGame`: the answer for the game the fan
 * picked.
 */
export function ShadeAnswer({ venue, nflSunSides, nflGame, milbShadeSides = [], milbGame }: {
  venue: UnifiedVenue;
  nflSunSides?: KickoffSunSides;
  nflGame?: NflGameShade;
  milbShadeSides?: string[];
  milbGame?: GameShade;
}) {
  const { name, roof, roofTranslucency, sunGlareNote, canopyCoveragePct } = venue;

  if (roof === 'fixed') {
    if (roofTranslucency === 'translucent-open-sides') {
      return (
        <AnswerShell name={name} isFixed={true}>
          <p style={{ margin: 0 }}>
            <strong>{name}</strong> has a translucent ETFE canopy with open sides, not an opaque dome.{' '}
            {sunGlareNote ?? 'Overhead sunlight is diffused through the canopy while low afternoon sun can enter directly through the open sides.'}
          </p>
        </AnswerShell>
      );
    }
    if (roofTranslucency === 'translucent') {
      return (
        <AnswerShell name={name} isFixed={true}>
          <p style={{ margin: 0 }}>
            <strong>{name}</strong> has a translucent ETFE roof rather than a solid opaque dome.{' '}
            {sunGlareNote ?? 'Direct sunburn is reduced, but diffused daylight and glass glare still enter the bowl.'}
          </p>
        </AnswerShell>
      );
    }
    return (
      <AnswerShell name={name} isFixed={true}>
        <p style={{ margin: 0 }}>
          <strong>{name}</strong> has a fixed roof, so every seat is out of the sun for the whole
          game, whatever the start time.
        </p>
      </AnswerShell>
    );
  }

  if (venue.league === 'NFL' && nflGame) {
    const opening = `the ${nflGame.time} game on ${nflGame.date}`;
    return (
      <AnswerShell name={name}>
        <p style={{ margin: 0 }}>
          {nflGame.side ? (
            <>
              {roof === 'retractable' && retractableRoofPrefix(sunGlareNote)}
              {kickoffSentence(opening, name, nflGame.side)}
              {canopyNote(canopyCoveragePct)}{' '}
              {nflGame.sunset && <>The sun sets at {nflGame.sunset}. </>}
              <Link href="/how-it-works" style={linkStyle}>
                How we work this out
              </Link>
              .
            </>
          ) : (
            <>
              For {opening} at <strong>{name}</strong>, the sun is down for the whole game, so every
              seat is out of the sun.
            </>
          )}
        </p>
      </AnswerShell>
    );
  }

  if (venue.league === 'NFL' && !nflSunSides) {
    // Only reached for a field whose direction we could not measure (a
    // retractable roof that was closed in every aerial photo).
    return (
      <AnswerShell name={name}>
        <p style={{ margin: 0 }}>
          {sunGlareNote ? (
            <>With the roof closed, overhead sun at <strong>{name}</strong> is blocked, though {lowerFirst(sunGlareNote)} </>
          ) : (
            <>With the roof closed, every seat at <strong>{name}</strong> is shaded. </>
          )}
          We haven&apos;t been able to measure which way the field runs (the roof is closed in every
          aerial photo), so we can&apos;t yet say which sideline shades first when it&apos;s open.
        </p>
      </AnswerShell>
    );
  }

  if (venue.league === 'NFL' && nflSunSides) {
    const {
      early,
      late,
      nightAfterSunset,
      hostsEarlySlot,
      earlyLabel,
      lateLabel,
      nightLabel,
      nightSide,
      sampleDate,
    } = nflSunSides;
    const dateLabel = formatSampleDate(sampleDate ?? EARLY_SEASON_DATE);
    return (
      <AnswerShell name={name}>
        <p style={{ margin: 0 }}>
          {roof === 'retractable' && retractableRoofPrefix(sunGlareNote)}
          {hostsEarlySlot === false ? (
            <>
              {kickoffSentence(`a ${lateLabel ?? '1:25 PM'} kickoff`, name, late)}
              {nightSentence(nightAfterSunset, nightLabel, nightSide)}
            </>
          ) : (
            <>
              {kickoffSentence(`a ${earlyLabel ?? '1:00 PM'} kickoff`, name, early)}{' '}
              {laterKickoffs(early, late, nightAfterSunset, lateLabel, nightLabel, nightSide)}
            </>
          )}
          {canopyNote(canopyCoveragePct)}
        </p>
        <p style={{ margin: '0.5rem 0 0', fontSize: '0.875rem', color: 'var(--ink-700, #334155)' }}>
          Based on the sun&apos;s path on {dateLabel}. Later in the season the sun is
          lower, so the shade reaches further toward the field.{' '}
          <Link href="/how-it-works" style={linkStyle}>
            How we work this out
          </Link>
        </p>
      </AnswerShell>
    );
  }

  const game = milbGame ? `the ${milbGame.time} game on ${milbGame.date}` : 'a 1:05 PM game';
  if (milbGame && !milbGame.sides) {
    return (
      <AnswerShell name={name}>
        <p style={{ margin: 0 }}>
          For {game} at <strong>{name}</strong>, the sun is down for the whole game, so every seat is
          out of the sun.
        </p>
      </AnswerShell>
    );
  }

  const [side, secondSide] = milbGame?.sides ?? milbShadeSides;
  return (
    <AnswerShell name={name}>
      <p style={{ margin: 0 }}>
        For {game} at <strong>{name}</strong>,{' '}
        {side ? (
          <>
            the <strong>{side}</strong>
            {secondSide && <> and the <strong>{secondSide}</strong></>}{' '}
            {secondSide ? 'tend' : 'tends'} to shade first, going by the way the park faces and the
            sun&apos;s path.
          </>
        ) : (
          <>
            the sun is behind the outfield for most of the game, so no side of the infield seating
            has a clear edge. Seats under a roof or overhang are the surest shade.
          </>
        )}{' '}
        {milbGame?.sunset && <>The sun sets at {milbGame.sunset}. </>}
        We don&apos;t have a seating map for this park, so we can&apos;t say which sections or rows.{' '}
        <Link href="/how-it-works" style={linkStyle}>
          How we work this out
        </Link>
        .
      </p>
    </AnswerShell>
  );
}

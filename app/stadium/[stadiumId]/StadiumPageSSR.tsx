// Server component: the venue page's static content (header, SSR shade
// summary table by start time, pure-CSS seasonal sun-angle bar chart, SVG tips,
// amenities, reciprocal playbook links, and hairline FAQs). The interactive
// game picker / architectural bowl map loads dynamically in its own client chunk.
import React from 'react';
import Link from 'next/link';
import { Stadium } from '../../../src/data/stadiums';
import { StadiumAmenities } from '../../../src/data/stadiumAmenities';
import StadiumTitleBlock from '../../../src/components/StadiumTitleBlock';
import { StadiumTitleData } from '../../../src/components/StadiumTitleBlock';
import ShadeFinderDynamic from '../../../src/components/ShadeFinder/ShadeFinderDynamic';
import { finderParks } from '../../../src/components/ShadeFinder/finderParks';
import { buildSeasonalShadeCopy } from '../../../src/utils/seasonalShade';
import { stadiumHistories } from '../../../src/data/stadiumDetails';
import { getAllPosts, type BlogPost } from '../../../lib/blog';
import { findVenueForPost } from '../../../src/utils/venueForPost';
import {
  ArrowRightIcon,
  CapIcon,
  ChevronDownIcon,
  DropletIcon,
  HelpCircleIcon,
  HomeIcon,
  LayersIcon,
  RoofFixedIcon,
  ShadeHalfIcon,
  ShieldCheckIcon,
  SunIcon,
  UmbrellaIcon,
  WindIcon,
} from '../../../src/components/Icons';
import { VenueProvenanceCard } from '../../../src/components/VenueProvenanceCard';
import VenueShareEmbedBar from '../../../src/components/VenueShareEmbedBar';
import {
  buildMlbMarkdownSummary,
  computeMlbVenueProvenance,
  type MlbSsrShadeSummary,
  type StadiumFaqItem,
  type VenueProvenanceSummary,
} from './mlbShadeSummary';
import type { ShadeStatus } from '../../../src/utils/shadeEngine';
import styles from './StadiumPageSSR.module.css';

interface StadiumPageSSRProps {
  stadium: Stadium;
  amenities: StadiumAmenities | null;
  shadeSummary: MlbSsrShadeSummary;
  faqs: StadiumFaqItem[];
  provenance?: VenueProvenanceSummary;
  markdownSummary?: string;
}

function getPublishedPlaybooksForStadium(stadiumId: string): BlogPost[] {
  return getAllPosts().filter((post) => findVenueForPost(post)?.id === stadiumId);
}

function confidenceBadgeClass(label: string): string {
  const lower = label.toLowerCase();
  if (lower.includes('high')) return styles.confHigh;
  if (lower.includes('med')) return styles.confMed;
  return styles.confLow;
}

function statusBadgeClass(status: ShadeStatus): string {
  if (status === 'shaded') return styles.statusShaded;
  if (status === 'partial') return styles.statusPartial;
  return styles.statusSun;
}

function statusLabel(status: ShadeStatus): string {
  if (status === 'shaded') return 'Shaded';
  if (status === 'partial') return 'Partial';
  return 'Sun';
}

export default function StadiumPageSSR({
  stadium,
  amenities,
  shadeSummary,
  faqs,
  provenance,
  markdownSummary,
}: StadiumPageSSRProps) {
  const isDome = stadium.roof === 'fixed';
  const playbooks = getPublishedPlaybooksForStadium(stadium.id);
  const resolvedProvenance = provenance ?? computeMlbVenueProvenance(stadium);
  const resolvedMarkdown = markdownSummary ?? buildMlbMarkdownSummary(stadium, shadeSummary);
  const totalMatrixSections = shadeSummary.sectionTierMatrix.reduce(
    (sum, tier) => sum + tier.sectionCount,
    0,
  );

  // Monthly midday sun height computed from THIS park's latitude.
  const months = buildSeasonalShadeCopy(
    stadium.latitude,
    stadium.longitude,
    stadium.name,
    [3, 4, 5, 6, 7, 8, 9],
  ).map((m) => ({ num: m.month, name: m.name, pattern: m.note, peakAltitudeDeg: m.peakAltitudeDeg }));

  const stadiumHistory = stadiumHistories[stadium.id];
  const titleData: StadiumTitleData = {
    purpose: 'shade-guide',
    stadium: { name: stadium.name, id: stadium.id },
    team: { name: stadium.team, league: 'MLB' },
    quickFacts: {
      location: { city: stadium.city, state: stadium.state },
      capacity: stadium.capacity,
      orientation: stadium.orientation,
      roofType: stadium.roof,
      yearBuilt: stadiumHistory?.opened,
      timezone: stadium.timezone,
    },
  };

  const sunscreenCount = amenities?.amenities.filter((a) => a.type === 'sunscreen_kiosk').length ?? 0;
  const familyAreas = amenities?.amenities.filter((a) => a.type === 'family_area') ?? [];

  const dayWindow = shadeSummary.windows[0];
  const daySides = shadeSummary.dayShadeSides;
  const daySidePhrase =
    daySides.length === 2
      ? `${daySides[0]} and ${daySides[1]}`
      : daySides.length === 1
        ? daySides[0]
        : 'covered rows under upper decks and roofs';
  const daySideVerb = daySides.length === 1 ? 'shades' : 'shade';
  const dayStartsWithCaveat = Boolean(dayWindow && /^(Partial shade|Minimal open-air)/i.test(dayWindow.shadedSummary));
  const daySummaryLower = dayWindow
    ? `${dayWindow.shadedSummary.charAt(0).toLowerCase()}${dayWindow.shadedSummary.slice(1)}`
    : '';

  return (
    <div className={styles.stadiumSsrPage}>
      <section className={styles.stadiumHero}>
        <div className={styles.container}>
          <StadiumTitleBlock data={titleData} showBreadcrumb={true} />
        </div>
      </section>

      {/* Pure server-rendered answer-first shade summary above the interactive finder (matches NFL/MiLB order) */}
      <section
        className={styles.answerSection}
        aria-label={`Where are the shaded seats at ${stadium.name}?`}
      >
        <div className={styles.container}>
          <div className={`${styles.answerBox} shade-answer-speakable`}>
            <span className={styles.answerBadge} aria-hidden="true">
              {isDome ? <RoofFixedIcon size={18} /> : <ShadeHalfIcon size={18} />}
            </span>
            <div className={styles.answerBody}>
              {isDome ? (
                <>
                  <p className={styles.answerLead}>
                    <strong>{stadium.name}</strong> has a permanent fixed roof, so every seat for{' '}
                    {stadium.team} home games is out of direct sun at any start time.
                  </p>
                  <p className={styles.answerMeta}>
                    Pick a game below to browse sections, or{' '}
                    <a href="#ssr-shade-summary-title">view the start-time summary table</a>.
                  </p>
                </>
              ) : (
                <>
                  <p className={styles.answerLead}>
                    {stadium.roof === 'retractable' ? (
                      <>
                        With <strong>{stadium.name}</strong>&apos;s retractable roof closed, every seat is shaded. With
                        the roof open for summer day games,{' '}
                      </>
                    ) : (
                      <>
                        For summer day games at <strong>{stadium.name}</strong>,{' '}
                      </>
                    )}
                    {daySides.length > 0 ? (
                      <>
                        the <strong>{daySidePhrase}</strong>
                      </>
                    ) : (
                      <strong>{daySidePhrase}</strong>
                    )}{' '}
                    generally {daySideVerb} earliest as the sun moves west.
                    {dayWindow &&
                      (dayStartsWithCaveat
                        ? ` In a typical 1:05 PM start, expect ${daySummaryLower}.`
                        : ` In a typical 1:05 PM start, top shaded tiers include ${dayWindow.shadedSummary}.`)}
                  </p>
                  <p className={styles.answerMeta}>
                    Pick your {stadium.team} game below for inning-by-inning section shade, or{' '}
                    <a href="#ssr-shade-summary-title">jump to the 1:05, 4:05 &amp; 7:05 PM shade table</a>.{' '}
                    <Link href="/how-it-works">How we calculate shade</Link>.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive game-by-game shade map */}
      <section className={styles.section} aria-labelledby="game-shade-title">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2 id="game-shade-title" className={styles.sectionTitle}>Shade for your game</h2>
            <p className={styles.sectionLead}>
              {isDome
                ? `${stadium.name} has a fixed roof, so every seat is out of the sun. Pick a game to check any section.`
                : 'Pick your game to see every section in sun or shade, inning by inning. Tap a section on the map, or search for yours.'}
            </p>
          </div>
          <ShadeFinderDynamic parks={finderParks(stadium.id)} lockedStadiumId={stadium.id} />
        </div>
      </section>

      {/* Pure server-rendered answer-first shade summary & table for crawlers and quick skimmers */}
      <section className={styles.section} aria-labelledby="ssr-shade-summary-title">
        <div className={styles.container}>
          <h2 id="ssr-shade-summary-title" className={styles.sectionTitle}>
            Shaded seats at {stadium.name} by game start time
          </h2>
          <div className={styles.summaryCard}>
            <p className={styles.summaryLead}>{shadeSummary.summaryParagraph}</p>
            <div className={styles.summaryTableWrap}>
              <table className={styles.summaryTable}>
                <thead>
                  <tr>
                    <th scope="col">Start Time</th>
                    <th scope="col">Most-Shaded Sections by Tier</th>
                    <th scope="col">Confidence</th>
                    <th scope="col">Most Sun-Exposed Areas</th>
                  </tr>
                </thead>
                <tbody>
                  {shadeSummary.windows.map((row) => (
                    <tr key={row.firstPitchLocal}>
                      <th scope="row" className={styles.timeCell}>
                        {row.label} ({row.firstPitchLocal})
                      </th>
                      <td>{row.shadedSummary}</td>
                      <td>
                        <span className={`${styles.confPill} ${confidenceBadgeClass(row.confidenceLabel)}`}>
                          {row.confidenceLabel}
                        </span>
                      </td>
                      <td>{row.sunExposedSummary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={styles.summaryNote}>
              Modeled for a clear {shadeSummary.referenceDateLabel} schedule using NREL&apos;s Solar Position Algorithm
              and {stadium.name}&apos;s seating geometry
              {stadium.roof === 'retractable' ? ' (retractable roof shown open)' : ''}.{' '}
              <Link href="/how-it-works">How we calculate shade</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Pure SSR Covered & Overhang Rows by Seating Tier + Collapsible Full Section & Seasonal Matrix */}
      <section className={styles.section} aria-labelledby="overhang-rows-title">
        <div className={styles.container}>
          <h2 id="overhang-rows-title" className={styles.sectionTitle}>
            Covered &amp; Overhang Rows by Seating Tier
          </h2>
          {isDome ? (
            <div className={styles.panelCard}>
              <p className={styles.domeNote}>
                <strong>Permanent fixed dome:</strong> Every seating tier and row at {stadium.name} is
                permanently covered under its fixed roof, so you do not need upper-deck overhang rows to stay
                out of the sun at any start time.
              </p>
            </div>
          ) : (
            <div className={styles.summaryCard}>
              <p className={styles.summaryLead}>
                Overhead upper decks, canopies, and roofs throw shade on back rows even when the midday sun is
                high. Below are the modeled overhang rows and estimated horizontal cover depth across every
                seating tier at {stadium.name}
                {stadium.roof === 'retractable' ? ' (shown with the retractable roof open)' : ''}.
              </p>
              <div className={styles.summaryTableWrap}>
                <table className={styles.summaryTable} data-testid="mlb-overhang-table">
                  <thead>
                    <tr>
                      <th scope="col">Seating Tier</th>
                      <th scope="col">Covered Rows</th>
                      <th scope="col">Overhang Depth</th>
                      <th scope="col">Overhang &amp; Roof Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {shadeSummary.overhangTiers.map((tier) => (
                      <tr key={tier.tierKey}>
                        <th scope="row" className={styles.tierNameCell}>
                          {tier.tierLabel}
                          <span className={styles.tierSubMeta}>
                            Sec. {tier.sectionRangeLabel} · ~{tier.typicalRows} rows
                          </span>
                        </th>
                        <td>
                          <span
                            className={`${styles.coverPill} ${
                              tier.coveredSectionCount > 0 ? styles.coverPillCovered : styles.coverPillOpen
                            }`}
                          >
                            {tier.coveredFromRowLabel}
                          </span>
                        </td>
                        <td className={styles.depthCell}>
                          {tier.overhangDepthFt !== null && tier.overhangDepthMeters !== null
                            ? `~${tier.overhangDepthFt} ft (${tier.overhangDepthMeters} m)`
                            : '—'}
                        </td>
                        <td className={styles.notesCell}>{tier.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className={styles.summaryNote}>
                Overhang cover rows are derived from {stadium.name}&apos;s seating-tier structure profile and
                modeled row tread depth. Check individual sections in the interactive map above for row-by-row
                sun angles.
              </p>
            </div>
          )}

          {/* Collapsible SSR Full-Tier Section & Seasonal Sun-Shift Matrix (zero JS, fully indexable in initial HTML) */}
          <details
            className={styles.matrixDetails}
            data-testid="mlb-full-section-matrix"
          >
            <summary className={styles.matrixSummary}>
              <span className={styles.matrixSummaryLeft}>
                <LayersIcon size={17} />
                <span>
                  Full Section-by-Section &amp; Seasonal Shade Matrix ({stadium.name})
                </span>
              </span>
              <span className={styles.matrixSummaryMeta}>
                {totalMatrixSections} sections · Apr / Jul / Sep
              </span>
              <ChevronDownIcon size={18} className={styles.matrixChevron} />
            </summary>
            <div className={styles.matrixBody}>
              <div>
                <h3 className={styles.matrixSubhead}>
                  All Seating Tiers &amp; Sections — 1:05 PM, 4:05 PM &amp; 7:05 PM (July 15)
                </h3>
                <p className={styles.matrixIntro}>
                  Average shade percentage and primary status across each tier&apos;s sections for mid-summer
                  starts, with every section number grouped by 1:05 PM shade status.
                </p>
                <div className={styles.summaryTableWrap}>
                  <table className={styles.summaryTable} data-testid="mlb-section-tier-matrix-table">
                    <thead>
                      <tr>
                        <th scope="col">Seating Tier &amp; Sections</th>
                        <th scope="col">1:05 PM</th>
                        <th scope="col">4:05 PM</th>
                        <th scope="col">7:05 PM</th>
                        <th scope="col">Overhang Cover</th>
                      </tr>
                    </thead>
                    <tbody>
                      {shadeSummary.sectionTierMatrix.map((row) => (
                        <tr key={row.tierKey}>
                          <th scope="row" className={styles.tierNameCell}>
                            {row.tierLabel} ({row.sectionCount})
                            <div className={styles.sectionListBlock}>
                              {isDome ? (
                                <span>
                                  <span className={styles.sectionBucketLabel}>All shaded (fixed roof): </span>
                                  {row.sectionIds.join(', ')}
                                </span>
                              ) : (
                                <>
                                  {row.dayShadedIds.length > 0 && (
                                    <span>
                                      <span className={styles.sectionBucketLabel}>1:05 PM Shaded: </span>
                                      {row.dayShadedIds.join(', ')}
                                    </span>
                                  )}
                                  {row.dayPartialIds.length > 0 && (
                                    <span>
                                      <span className={styles.sectionBucketLabel}>1:05 PM Partial: </span>
                                      {row.dayPartialIds.join(', ')}
                                    </span>
                                  )}
                                  {row.daySunIds.length > 0 && (
                                    <span>
                                      <span className={styles.sectionBucketLabel}>1:05 PM Sun: </span>
                                      {row.daySunIds.join(', ')}
                                    </span>
                                  )}
                                </>
                              )}
                            </div>
                          </th>
                          <td>
                            <span className={`${styles.statusBadge} ${statusBadgeClass(row.window105.primaryStatus)}`}>
                              {row.window105.avgShadePct}% · {statusLabel(row.window105.primaryStatus)}
                            </span>
                          </td>
                          <td>
                            <span className={`${styles.statusBadge} ${statusBadgeClass(row.window405.primaryStatus)}`}>
                              {row.window405.avgShadePct}% · {statusLabel(row.window405.primaryStatus)}
                            </span>
                          </td>
                          <td>
                            <span className={`${styles.statusBadge} ${statusBadgeClass(row.window705.primaryStatus)}`}>
                              {row.window705.avgShadePct}% · {statusLabel(row.window705.primaryStatus)}
                            </span>
                          </td>
                          <td className={styles.notesCell}>{row.coveredFromRowLabel}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <h3 className={styles.matrixSubhead}>
                  Seasonal Sun-Shift Comparison: April vs. July vs. September
                </h3>
                <p className={styles.matrixIntro}>
                  Computed directly from NREL&apos;s Solar Position Algorithm for {stadium.name}&apos;s exact
                  coordinates ({stadium.latitude.toFixed(2)}°N, {Math.abs(stadium.longitude).toFixed(2)}°W,{' '}
                  {stadium.timezone}).
                </p>
                <div className={styles.summaryTableWrap}>
                  <table className={styles.summaryTable} data-testid="mlb-seasonal-shift-table">
                    <thead>
                      <tr>
                        <th scope="col">Season Date</th>
                        <th scope="col">Peak Sun Altitude</th>
                        <th scope="col">1:05 PM Shade Side</th>
                        <th scope="col">4:05 PM Shade Side</th>
                        <th scope="col">Local Sunset</th>
                      </tr>
                    </thead>
                    <tbody>
                      {shadeSummary.seasonalShifts.map((shift) => (
                        <tr key={shift.isoDate}>
                          <th scope="row" className={styles.timeCell}>
                            {shift.seasonLabel}
                          </th>
                          <td className={styles.depthCell}>{shift.peakSolarAltitudeDeg}°</td>
                          <td>{shift.shadeSides105}</td>
                          <td>{shift.shadeSides405}</td>
                          <td className={styles.timeCell}>{shift.sunsetLocal}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </details>
        </div>
      </section>

      {/* Reciprocal In-Depth Seating Playbook link whenever a published blog post exists for this park */}
      {playbooks.length > 0 && (
        <section className={styles.section} aria-labelledby="seating-playbook-title">
          <div className={styles.container}>
            {playbooks.map((post) => (
              <aside key={post.slug} className={styles.playbookCard}>
                <div className={styles.playbookCopy}>
                  <p id="seating-playbook-title" className={styles.playbookEyebrow}>
                    In-Depth Seating Playbook · {post.readingTime}
                  </p>
                  <h2 className={styles.playbookTitle}>
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className={styles.playbookDesc}>{post.description}</p>
                </div>
                <Link href={`/blog/${post.slug}`} className={styles.playbookLink}>
                  <span>Read Playbook</span>
                  <ArrowRightIcon size={15} />
                </Link>
              </aside>
            ))}
          </div>
        </section>
      )}

      {/* Pure-CSS Seasonal Sun-Angle Visual Bar Chart */}
      <section className={styles.section} aria-labelledby="seasonal-sun-title">
        <div className={styles.container}>
          <h2 id="seasonal-sun-title" className={styles.sectionTitle}>How High the Sun Gets</h2>
          {isDome ? (
            <div className={styles.panelCard}>
              <p className={styles.domeNote}>
                {stadium.name} has a fixed roof and is climate-controlled, so the time of year doesn&apos;t change anything:
                every seat is out of the sun all season.
              </p>
            </div>
          ) : (
            <div className={styles.panelCard}>
              <p className={styles.panelIntro}>
                The higher the sun, the less shade the stands throw. Peak midday sun altitude at {stadium.name} by month:
              </p>
              <ol className={styles.sunChartList} aria-label={`Monthly peak midday sun angle at ${stadium.name}`}>
                {months.map((month) => {
                  const deg = Math.round(month.peakAltitudeDeg);
                  const pct = Math.min(100, Math.max(8, (month.peakAltitudeDeg / 90) * 100));
                  return (
                    <li key={month.num} className={styles.sunChartRow}>
                      <div className={styles.sunChartMain}>
                        <span className={styles.sunMonthName}>{month.name}</span>
                        <div className={styles.sunBarTrack} aria-hidden="true">
                          <div
                            className={styles.sunBarFill}
                            style={{ width: `${pct.toFixed(1)}%` }}
                          />
                        </div>
                        <span className={styles.sunDegValue} aria-label={`${deg} degrees above the horizon at midday`}>
                          {deg}°
                        </span>
                      </div>
                      <p className={styles.sunMonthInsight}>{month.pattern}</p>
                    </li>
                  );
                })}
              </ol>
            </div>
          )}
        </div>
      </section>

      {/* SVG Sun Protection Tip Grid (outdoor & retractable-roof parks only; fixed domes are enclosed) */}
      {!isDome && (
        <section className={styles.section} aria-labelledby="sun-tips-title">
          <div className={styles.container}>
            <h2 id="sun-tips-title" className={styles.sectionTitle}>Sun Protection Tips for {stadium.name}</h2>
            <div className={styles.tipsGrid}>
              <article className={styles.tipCard}>
                <div className={styles.tipHeader}>
                  <span className={`${styles.tipIconBadge} ${styles.tipBadgeSun}`} aria-hidden="true">
                    <SunIcon size={18} />
                  </span>
                  <h3>Peak Sun Hours</h3>
                </div>
                <p>The sun is strongest between 11 AM and 4 PM. Day games at {stadium.name} get the most sun during these hours.</p>
              </article>

              <article className={styles.tipCard}>
                <div className={styles.tipHeader}>
                  <span className={`${styles.tipIconBadge} ${styles.tipBadgeShield}`} aria-hidden="true">
                    <ShieldCheckIcon size={18} />
                  </span>
                  <h3>Sunscreen Stations</h3>
                </div>
                <p>
                  {sunscreenCount
                    ? `Free sunscreen available at ${sunscreenCount} locations`
                    : 'Bring your own sunscreen — SPF 30+ recommended'}
                </p>
              </article>

              <article className={styles.tipCard}>
                <div className={styles.tipHeader}>
                  <span className={`${styles.tipIconBadge} ${styles.tipBadgeCap}`} aria-hidden="true">
                    <CapIcon size={18} />
                  </span>
                  <h3>Recommended Gear</h3>
                </div>
                <ul className={styles.tipList}>
                  <li>Wide-brimmed hat or cap with neck protection</li>
                  <li>Sunglasses with UV protection</li>
                  <li>Light-colored, loose-fitting clothing</li>
                  <li>Portable shade umbrella (check stadium policy)</li>
                </ul>
              </article>

              <article className={styles.tipCard}>
                <div className={styles.tipHeader}>
                  <span className={`${styles.tipIconBadge} ${styles.tipBadgeWater}`} aria-hidden="true">
                    <DropletIcon size={18} />
                  </span>
                  <h3>Stay Hydrated</h3>
                </div>
                <p>Drink water regularly, especially during day games. {stadium.name} has water fountains on each level.</p>
              </article>
            </div>
          </div>
        </section>
      )}

      {amenities && (
        <section className={styles.section} aria-labelledby="amenities-title">
          <div className={styles.container}>
            <h2 id="amenities-title" className={styles.sectionTitle}>Shade-Related Amenities</h2>
            <div className={styles.amenitiesGrid}>
              <div className={styles.amenityCategory}>
                <div className={styles.tipHeader}>
                  <span className={`${styles.tipIconBadge} ${styles.tipBadgeShield}`} aria-hidden="true">
                    <UmbrellaIcon size={18} />
                  </span>
                  <h3>Covered Concourse Areas</h3>
                </div>
                <p>Concourse coverage and access can vary. Check the club&apos;s official venue guide for current shelter and access information.</p>
              </div>

              <div className={styles.amenityCategory}>
                <div className={styles.tipHeader}>
                  <span className={`${styles.tipIconBadge} ${styles.tipBadgeCap}`} aria-hidden="true">
                    <WindIcon size={18} />
                  </span>
                  <h3>Indoor Spaces</h3>
                </div>
                <ul className={styles.amenityList}>
                  <li>Club lounges with AC (Club level ticket required)</li>
                  <li>Team stores and restaurants</li>
                  <li>First aid stations with cooling areas</li>
                </ul>
              </div>

              <div className={styles.amenityCategory}>
                <div className={styles.tipHeader}>
                  <span className={`${styles.tipIconBadge} ${styles.tipBadgeWater}`} aria-hidden="true">
                    <HomeIcon size={18} />
                  </span>
                  <h3>Family Areas</h3>
                </div>
                {familyAreas.length > 0 ? (
                  <ul className={styles.amenityList}>
                    {familyAreas.map((area) => (
                      <li key={area.id}>
                        {area.name} — Level {area.level}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>Check guest services on the main concourse for family nursing rooms and shaded quiet areas.</p>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Refined Editorial Hairline FAQs (verbatim 1:1 with FAQPage JSON-LD) */}
      <section className={styles.section} aria-labelledby="stadium-faq-title">
        <div className={styles.container}>
          <h2 id="stadium-faq-title" className={styles.sectionTitle}>Frequently Asked Questions</h2>
          <div className={styles.faqList}>
            {faqs.map((item) => (
              <article key={item.question} className={styles.faqItem}>
                <h3 className={styles.faqQuestion}>
                  <HelpCircleIcon size={17} className={styles.faqIcon} />
                  <span>{item.question}</span>
                </h3>
                <p className={styles.faqAnswer}>{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Per-Park Measurement Provenance + Share / Embed / Report Bar */}
      <section className={styles.section} aria-label="Data provenance and sharing tools">
        <div className={styles.container}>
          <div className={styles.trustStack}>
            <VenueProvenanceCard provenance={resolvedProvenance} />
            <VenueShareEmbedBar
              venueId={stadium.id}
              venueName={stadium.name}
              teamName={stadium.team}
              league="MLB"
              markdownSummary={resolvedMarkdown}
            />
          </div>
        </div>
      </section>

      <section className={styles.stadiumCtaWrap}>
        <div className={styles.container}>
          <div className={styles.stadiumCta}>
            <h2>More Ballparks</h2>
            <p>Planning another trip? Every MLB ballpark has the same game-by-game shade map.</p>
            <div className={styles.ctaButtons}>
              <Link href="/stadiums" className={styles.ctaBtn}>
                <span>View All Stadiums</span>
                <ArrowRightIcon size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

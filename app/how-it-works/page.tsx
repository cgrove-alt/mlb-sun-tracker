import { Metadata } from 'next';
import Link from 'next/link';
import { SHADE_DATA_VERIFIED_ISO, SHADE_DATA_VERIFIED_LABEL } from '../../src/data/shadeDataVerified';
import { getMethodologyProvenanceStats } from '../../src/data/methodologyProvenanceStats';
import { SafeSchema } from '../../components/SafeSchema';
import {
  buildPageMetadata,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_ORG_ID,
  SITE_URL,
} from '../../src/utils/pageMetadata';
import {
  ArrowRightIcon,
  BaseballIcon,
  CalendarIcon,
  ChevronRightIcon,
  CloudSunIcon,
  CompassIcon,
  FootballIcon,
  InfoIcon,
  LayersIcon,
  ShieldCheckIcon,
  StadiumIcon,
  SunIcon,
} from '../../src/components/Icons';

export const metadata: Metadata = buildPageMetadata({
  title: 'How It Works: MLB, NFL & MiLB Shade Math | The Shadium',
  description:
    'How The Shadium calculates shade for MLB, NFL, and MiLB using NREL SPA solar math, USGS 3DEP lidar, NAIP aerial axes, glare notes, and confidence tiers.',
  path: '/how-it-works',
  ogType: 'article',
});

const techArticleSchema = {
  '@context': 'https://schema.org',
  '@type': 'TechArticle',
  headline: 'How The Shadium Calculates Stadium Shade Across MLB, NFL, and MiLB',
  description:
    'Methodology behind The Shadium across 182 MLB, NFL, and MiLB venues: NREL Solar Position Algorithm (±0.0003°), USGS 3DEP airborne lidar stand geometry, NAIP/OSM/Sentinel-2 orientation measurements, NFL kickoff glare and canopy modeling, MiLB directional models, MLB StatsAPI and ESPN schedules, and Open-Meteo weather forecasts.',
  image: [DEFAULT_OG_IMAGE],
  url: `${SITE_URL}/how-it-works`,
  datePublished: '2025-04-01',
  dateModified: SHADE_DATA_VERIFIED_ISO,
  author: {
    '@type': 'Organization',
    '@id': SITE_ORG_ID,
    name: SITE_NAME,
    url: `${SITE_URL}/about`,
  },
  publisher: {
    '@type': 'Organization',
    '@id': SITE_ORG_ID,
    name: SITE_NAME,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo512.png`, width: 512, height: 512 },
  },
  mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/how-it-works` },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'How It Works', item: `${SITE_URL}/how-it-works` },
  ],
};

function joinList(items: readonly string[]): string {
  if (items.length <= 1) return items[0] ?? '';
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`;
}

export default function HowItWorksPage() {
  const stats = getMethodologyProvenanceStats();

  return (
    <div className="min-h-screen bg-canvas">
      <SafeSchema schema={techArticleSchema} />
      <SafeSchema schema={breadcrumbSchema} />
      <div className="max-w-[920px] mx-auto px-5 pt-6 pb-16">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-ink-600 mb-5" aria-label="Breadcrumb">
          <Link href="/" className="font-medium hover:text-brand-700 hover:underline">Home</Link>
          <ChevronRightIcon size={14} className="text-ink-500" />
          <span className="font-semibold text-ink-900">How It Works</span>
        </nav>

        <section
          className="relative overflow-hidden rounded-[20px] px-6 py-9 md:px-10 md:py-11 mb-8 text-white shadow-elevated"
          style={{
            background:
              'radial-gradient(ellipse 68% 85% at 88% -8%, rgba(245, 158, 11, 0.2), transparent 62%), linear-gradient(135deg, #0b1f3a 0%, #102f57 52%, #15437d 100%)',
          }}
        >
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-white/15 border border-white/20 text-amber-100 mb-4">
              <CompassIcon size={14} />
              <span>Methodology — MLB, NFL &amp; MiLB</span>
            </span>
            <h1 className="font-display text-balance font-extrabold tracking-tight text-white text-[clamp(1.85rem,3.6vw,2.65rem)] leading-[1.12] mb-3">
              How The Shadium calculates shade
            </h1>
            <p className="text-base md:text-[1.0625rem] text-slate-100 leading-relaxed m-0">
              Across all <strong>{stats.totalVenues} venues</strong> — {stats.mlb.totalParks} MLB
              ballparks, {stats.nfl.totalTeamGuides} NFL team guides ({stats.nfl.physicalStadiums}{' '}
              physical stadiums), and {stats.milb.totalParks} MiLB parks — The Shadium computes sun
              and shade from solar physics, measured venue geometry, real game schedules, and
              explicit uncertainty bounds instead of generic forum guesses.
            </p>
          </div>
        </section>

        {/* Live Data Coverage Snapshot */}
        <section
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6"
          aria-label="Live methodology provenance snapshot"
        >
          <div className="rounded-[14px] border border-slate-200 bg-white p-5 shadow-card">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-700 mb-2">
              <BaseballIcon size={15} />
              <span>MLB 3D Engine</span>
            </div>
            <p className="font-display text-2xl font-extrabold text-brand-900 m-0 mb-1">
              {stats.mlb.lidarMeasuredParks} / {stats.mlb.totalParks} lidar-profiled
            </p>
            <p className="text-xs text-ink-600 leading-relaxed m-0">
              {stats.mlb.sourceBackedSectionCharts}/{stats.mlb.totalParks} official club charts,{' '}
              {stats.mlb.gisMeasuredOrientations} GIS-measured bearings,{' '}
              {stats.mlb.realGameReferenceValidatedParks}-park real-game reference checks.
            </p>
          </div>

          <div className="rounded-[14px] border border-slate-200 bg-white p-5 shadow-card">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2">
              <FootballIcon size={15} />
              <span>NFL Sideline &amp; Glare</span>
            </div>
            <p className="font-display text-2xl font-extrabold text-brand-900 m-0 mb-1">
              {stats.nfl.measuredTeamGuides} / {stats.nfl.totalTeamGuides} axes measured
            </p>
            <p className="text-xs text-ink-600 leading-relaxed m-0">
              {stats.nfl.measuredPhysicalStadiums}/{stats.nfl.physicalStadiums} stadiums mapped;{' '}
              {stats.nfl.canopyVenues.length} canopy percentages,{' '}
              {stats.nfl.translucentAndGlareVenues.length} translucent/glare roofs,{' '}
              {stats.nfl.unmeasuredRetractableVenues.length} unmeasured retractable roof.
            </p>
          </div>

          <div className="rounded-[14px] border border-slate-200 bg-white p-5 shadow-card">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sun-700 mb-2">
              <StadiumIcon size={15} />
              <span>MiLB Orientation Model</span>
            </div>
            <p className="font-display text-2xl font-extrabold text-brand-900 m-0 mb-1">
              {stats.milb.measuredParks} / {stats.milb.totalParks} parks measured
            </p>
            <p className="text-xs text-ink-600 leading-relaxed m-0">
              {stats.milb.aerialPhotoParks} aerial/GIS photo measurements +{' '}
              {stats.milb.satelliteMeasuredParks} Sentinel-2 satellite fits;{' '}
              {stats.milb.pendingSurveyParks.length} new parks flagged pending survey.
            </p>
          </div>
        </section>

        <div className="space-y-5">
          {/* 1. Shared Solar Foundation */}
          <section className="rounded-[14px] border border-slate-200 bg-white p-6 md:p-7 shadow-card">
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-sun-50 text-sun-700 shrink-0">
                <SunIcon size={19} />
              </span>
              <h2 className="font-display text-xl font-bold text-brand-900 m-0">
                1. Shared Solar Engine — NREL Solar Position Algorithm (±0.0003°)
              </h2>
            </div>
            <p className="text-ink-700 leading-relaxed mb-3">
              Every MLB, NFL, and MiLB calculation starts with the exact sun vector for the
              stadium&apos;s latitude, longitude, date, and local time zone. We compute solar{' '}
              <strong className="text-ink-900">azimuth</strong> (compass bearing) and{' '}
              <strong className="text-ink-900">elevation</strong> (altitude above the horizon) using
              the{' '}
              <a
                href="https://www.nrel.gov/docs/fy08osti/34302.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-700 font-medium underline underline-offset-2 hover:text-brand-900"
              >
                NREL Solar Position Algorithm (SPA)
              </a>
              , accurate to <strong className="text-ink-900">±0.0003°</strong> with atmospheric
              refraction included so low twilight sun angles match what fans actually see in the
              stands.
            </p>
            <p className="text-ink-700 leading-relaxed m-0">
              Our implementation is verified against the worked test case in NREL/TP-560-34302 and
              cross-checked against NOAA&apos;s Solar Calculator across latitudes, seasons, and
              time zones.
            </p>
          </section>

          {/* 2. MLB 3D Solar-Geometry Engine */}
          <section id="mlb-methodology" className="rounded-[14px] border border-slate-200 bg-white p-6 md:p-7 shadow-card">
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-brand-50 text-brand-700 shrink-0">
                <LayersIcon size={19} />
              </span>
              <h2 className="font-display text-xl font-bold text-brand-900 m-0">
                2. MLB 3D Solar-Geometry Engine ({stats.mlb.totalParks} Ballparks)
              </h2>
            </div>

            <p className="text-ink-700 leading-relaxed mb-4">
              MLB ballpark pages model individual seating sections and row depth across every
              30-minute step of a game by combining four measured inputs:
            </p>

            <ul className="list-disc pl-5 space-y-2.5 text-sm text-ink-700 leading-relaxed mb-4">
              <li>
                <strong className="text-ink-900">Club seating charts ({stats.mlb.sourceBackedSectionCharts} of {stats.mlb.totalParks} source-backed):</strong>{' '}
                Every section&apos;s identity and position comes from its club&apos;s published
                seating map ({stats.mlb.sectionSourceBreakdown.clubLinked3dMap} club-linked 3D maps,{' '}
                {stats.mlb.sectionSourceBreakdown.officialStaticChart} official static charts, and{' '}
                {stats.mlb.sectionSourceBreakdown.clubLinkedVirtualVenue} club-linked virtual
                venues), with {stats.mlb.reconciledSectionCharts} of {stats.mlb.totalParks}{' '}
                inventories reconciled.
              </li>
              <li>
                <strong className="text-ink-900">GIS-measured compass bearings ({stats.mlb.gisMeasuredOrientations} of {stats.mlb.totalParks} parks):</strong>{' '}
                Home-plate-to-center-field orientation is measured directly on north-up USDA NAIP
                orthophotos (0.3 m–0.6 m resolution) and City of Toronto 5 cm orthophotos at{' '}
                <strong className="text-ink-900">±1°–2°</strong> precision via multiple independent
                diamond-symmetry fits (home-to-mound, infield dirt mirror axis, grass-square edges,
                and foul-line bisector). {stats.mlb.fixedRoofParks.join(', ')} is a permanent fixed
                dome (orientation nominal), and Globe Life Field stays labelled estimated (±18°)
                because public aerial flights show its retractable roof closed.
              </li>
              <li>
                <strong className="text-ink-900">USGS 3DEP airborne lidar stand geometry ({stats.mlb.lidarMeasuredParks} of {stats.mlb.totalParks} parks):</strong>{' '}
                Stand heights, seating-bowl rake, upper-deck soffits, and roof overhangs are
                measured from public-domain USGS 3D Elevation Program laser scans at{' '}
                {stats.mlb.lidarMeasuredParks} parks. At {stats.mlb.modeledRetractableParks.length}{' '}
                retractable-roof parks where open-roof lidar is unavailable (
                {joinList(stats.mlb.modeledRetractableParks)}), stand geometry is modeled from
                published architectural dimensions and aerial roof-edge traces;{' '}
                {joinList(stats.mlb.fixedRoofParks)} has a fixed roof covering every seat. We also
                maintain checksum-locked deep geometry evidence audits for{' '}
                {stats.mlb.geometryEvidenceAuditedParks} parks documenting lidar acquisition years,
                point spacing, and renovation currency.
              </li>
              <li>
                <strong className="text-ink-900">Perturbation confidence &amp; {stats.mlb.realGameReferenceValidatedParks}-park real-game reference checks:</strong>{' '}
                We trace shadows cast by the seating bowl, upper deck, and roof across each
                section&apos;s rows every 30 minutes, then perturb park bearing by its measured ±
                uncertainty and stand/overhang dimensions by ±10%–20% (or ±50% where modeled). A
                section is labelled <strong className="text-ink-900">High</strong> confidence only
                when every 30-minute step holds across perturbations,{' '}
                <strong className="text-ink-900">Medium</strong> when 1–2 steps flip, and{' '}
                <strong className="text-ink-900">Low</strong> when more do. Across{' '}
                <strong className="text-ink-900">{stats.mlb.realGameReferenceValidatedParks} parks</strong>,
                engine predictions are regression-tested against published real-game shade reports.
              </li>
            </ul>
          </section>

          {/* 3. NFL Sideline & Roof Glare Model */}
          <section id="nfl-methodology" className="rounded-[14px] border border-slate-200 bg-white p-6 md:p-7 shadow-card">
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-emerald-50 text-emerald-800 shrink-0">
                <FootballIcon size={19} />
              </span>
              <h2 className="font-display text-xl font-bold text-brand-900 m-0">
                3. NFL Sideline &amp; Roof Glare Model ({stats.nfl.totalTeamGuides} Team Guides / {stats.nfl.physicalStadiums} Stadiums)
              </h2>
            </div>

            <p className="text-ink-700 leading-relaxed mb-4">
              Football stadiums are symmetric along the end-zone-to-end-zone field axis (a 10° and
              190° axis produce identical shadow geometry), so NFL pages answer which sideline and
              end zone put the sun at fans&apos; backs — while explicitly handling canopies,
              translucent roofs, glass-wall glare, and unmeasured roofs:
            </p>

            <ul className="list-disc pl-5 space-y-2.5 text-sm text-ink-700 leading-relaxed mb-4">
              <li>
                <strong className="text-ink-900">Field-axis measurement ({stats.nfl.measuredTeamGuides} of {stats.nfl.totalTeamGuides} team guides / {stats.nfl.measuredPhysicalStadiums} of {stats.nfl.physicalStadiums} stadiums):</strong>{' '}
                Field axes are measured from OpenStreetMap playing-field outlines cross-checked
                against USDA NAIP aerial orthoimagery ({stats.nfl.methodBreakdown.osmPitch} team
                guides), OSM roll-out grass-tray axes ({stats.nfl.methodBreakdown.osmGrassTray}{' '}
                stadiums: Allegiant and State Farm), direct NAIP/aerial imagery (
                {stats.nfl.methodBreakdown.imagery} team guides), and 16 Sentinel-2 satellite
                captures at the 2026-opened Highmark Stadium ({stats.nfl.methodBreakdown.satellite}{' '}
                stadium). Cross-checked fields agree within ~1° (recorded with conservative ±3°–6°
                uncertainty bounds in our orientation registry).
              </li>
              <li>
                <strong className="text-ink-900">True local broadcast kickoff slots (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">kickoffSunSides</code>):</strong>{' '}
                We sample NREL SPA every 15 minutes across a full 3.5-hour (210-minute) game window
                using real NFL national broadcast slots in each venue&apos;s local time zone.
                Eastern and Central venues evaluate both the{' '}
                <strong className="text-ink-900">1:00 PM ET</strong> early window (1:00 PM EDT /
                12:00 PM CDT) and <strong className="text-ink-900">4:25 PM ET</strong> late window
                (4:25 PM EDT / 3:25 PM CDT). Mountain and Pacific venues never host 10 AM or 11 AM
                local home games, so they evaluate their true afternoon slot (
                <strong className="text-ink-900">2:25 PM MT</strong> /{' '}
                <strong className="text-ink-900">1:25 PM PT</strong>) plus early-season 8:20 PM ET
                prime-time kickoffs that start before sunset. A sideline is named only when the
                mean across-field horizontal sun projection reaches at least 0.20; otherwise we
                report that the sun runs along the field and highlight the sun-backed end zone or
                overhangs.
              </li>
              <li>
                <strong className="text-ink-900">Permanent canopy coverage:</strong>{' '}
                Open-air stadiums with major overhead canopies surface explicit coverage ratios —{' '}
                {joinList(
                  stats.nfl.canopyVenues.map(
                    (v) => `${v.name} (~${v.canopyCoveragePct}% permanent canopy)`,
                  ),
                )}{' '}
                — alongside their sideline sun angles.
              </li>
              <li>
                <strong className="text-ink-900">Translucent ETFE roofs &amp; glass-wall glare:</strong>{' '}
                Only opaque fixed roofs ({stats.nfl.opaqueFixedTeamGuides} stadiums: Ford Field and
                Caesars Superdome) are treated as fully shaded bowls. Translucent ETFE and
                glass-walled venues ({joinList(stats.nfl.translucentAndGlareVenues.map((v) => v.name))})
                are never called opaque domes — every guide, dataset, and embed card carries
                explicit glare warnings for open sides (SoFi Stadium), transparent ETFE roof panels
                and glass gates (U.S. Bank Stadium, Allegiant Stadium), and west-facing end-zone
                glass beams even with the roof closed (AT&amp;T Stadium).
              </li>
              <li>
                <strong className="text-ink-900">Honest handling of unmeasured roofs:</strong>{' '}
                At {joinList(stats.nfl.unmeasuredRetractableVenues.map((v) => v.name))}, the
                retractable roof is closed in every available aerial flight and no OSM pitch
                polygon pins down the field axis. Rather than emit a fabricated compass angle, we
                state that the closed roof shades all seats and explicitly withhold open-roof
                sideline predictions pending aerial verification.
              </li>
            </ul>
          </section>

          {/* 4. MiLB Ballpark Orientation Model */}
          <section id="milb-methodology" className="rounded-[14px] border border-slate-200 bg-white p-6 md:p-7 shadow-card">
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-sun-50 text-sun-700 shrink-0">
                <StadiumIcon size={19} />
              </span>
              <h2 className="font-display text-xl font-bold text-brand-900 m-0">
                4. MiLB Ballpark Orientation Model ({stats.milb.totalParks} Parks)
              </h2>
            </div>

            <p className="text-ink-700 leading-relaxed mb-4">
              Minor League Baseball parks span Triple-A, Double-A, High-A, and Single-A without
              uniform club 3D seat maps or lidar profiles. Instead of inventing fake section
              numbers, MiLB pages run a physics-grounded directional model (
              <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">dayGameShadeSides</code>
              ) built on measured home-plate-to-center-field compass bearings:
            </p>

            <ul className="list-disc pl-5 space-y-2.5 text-sm text-ink-700 leading-relaxed mb-4">
              <li>
                <strong className="text-ink-900">Measured vs. pending-survey breakdown ({stats.milb.measuredParks} of {stats.milb.totalParks} measured):</strong>{' '}
                <strong className="text-ink-900">{stats.milb.aerialPhotoParks} parks</strong> are
                measured from aerial orthophotos ({stats.milb.photoFitParks} automated NAIP + USGS
                aerial photo infield-template fits at ±5° visually verified on the imagery, plus{' '}
                {stats.milb.gisMeasuredParks} shared MLB venue GIS-measured at ±1.5°, Sutter Health
                Park), and{' '}
                <strong className="text-ink-900">{stats.milb.satelliteMeasuredParks} parks</strong>{' '}
                (newer 2025/rebuilt parks and Vancouver&apos;s Nat Bailey Stadium in Canada) are
                measured via multi-date Sentinel-2 satellite median fits (±8°).
              </li>
              <li>
                <strong className="text-ink-900">Six pending-survey parks ({stats.milb.pendingSurveyParks.length} of {stats.milb.totalParks}):</strong>{' '}
                Newly opened or relocated 2025–2026 ballparks without verified post-opening aerial
                imagery —{' '}
                {joinList(
                  stats.milb.pendingSurveyParks.map((p) => `${p.name} (${p.city}, ${p.state})`),
                )}{' '}
                — are explicitly marked unmeasured rather than publishing placeholder compass
                directions.
              </li>
              <li>
                <strong className="text-ink-900">Directional day-game &amp; specific-game calculation:</strong>{' '}
                For static park summaries, we run NREL SPA every 15 minutes over 3 hours across six
                representative 2026 Sunday 1:05 PM local games (April through September). Any
                seating side (first-base side, third-base side, or behind home plate) within 60° of
                the mean horizontal sun direction has the sun at its back and shades earliest. When
                the sun sits behind the outfield, we say no infield side has a clear edge and point
                to roof or press-box overhangs. In the live game lookup, the exact same math runs
                for your chosen evening or day first pitch.
              </li>
            </ul>
          </section>

          {/* 5. Official Game Schedules & Weather */}
          <section className="rounded-[14px] border border-slate-200 bg-white p-6 md:p-7 shadow-card">
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-brand-50 text-brand-700 shrink-0">
                <CalendarIcon size={19} />
              </span>
              <h2 className="font-display text-xl font-bold text-brand-900 m-0">
                5. Game Schedules &amp; Weather Forecasts
              </h2>
            </div>
            <p className="text-ink-700 leading-relaxed mb-3">
              Shade shifts dramatically with first pitch and kickoff time, so we use official MLB
              schedule data (MLB Advanced Media) for MLB and the minor leagues, and the NFL
              schedule from ESPN, to tie every calculation to the real game you pick in the
              stadium&apos;s local time zone.
            </p>
            <div className="flex items-start gap-3 p-4 rounded-[10px] border border-slate-200 bg-canvas">
              <CloudSunIcon size={18} className="text-brand-700 shrink-0 mt-0.5" />
              <p className="text-sm text-ink-700 leading-relaxed m-0">
                <strong className="text-ink-900">Weather — Open-Meteo:</strong> The interactive MLB
                shade map models a clear sky so architectural shadow lines stay easy to compare
                weeks in advance. The full stadium finder, used for MiLB and NFL venues, adds live
                cloud-cover and game-time forecasts from{' '}
                <a
                  href="https://open-meteo.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-700 font-medium underline underline-offset-2 hover:text-brand-900"
                >
                  Open-Meteo
                </a>
                .
              </p>
            </div>
          </section>

          {/* 6. Accuracy & Limitations */}
          <section className="rounded-[14px] border border-amber-200 border-l-4 border-l-sun-600 bg-sun-50 p-6 md:p-7 shadow-xs">
            <div className="flex items-center gap-3 mb-3.5">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-white text-sun-700 border border-amber-200 shrink-0">
                <InfoIcon size={19} />
              </span>
              <h2 className="font-display text-xl font-bold text-amber-950 m-0">
                Accuracy &amp; limitations (the honest part)
              </h2>
            </div>
            <ul className="list-disc pl-5 space-y-2 text-sm text-amber-950/90 leading-relaxed m-0">
              <li>
                At retractable-roof MLB and NFL venues, directional and section models evaluate the
                roof <strong>open</strong>. When closed, overhead sun is blocked (though end-zone
                glass glare such as AT&amp;T Stadium&apos;s west wall still applies). Roof status is
                decided by the club on game day.
              </li>
              <li>
                Where MLB stands are modeled rather than lidar-measured, more sections are labelled
                Medium or Low confidence. Public section results are engineered estimates — not
                survey-certified row guarantees.
              </li>
              <li>
                Where a roof or deck edge crosses a section diagonally, one end of a row can move
                into shade slightly earlier than the other.
              </li>
              <li>
                Weather changes quickly. Passing clouds, humidity, and temperature shifts change
                how sun feels even when geometry is exact.
              </li>
              <li>
                The multi-league venue dataset was last verified on{' '}
                <strong>{SHADE_DATA_VERIFIED_LABEL}</strong> ({SHADE_DATA_VERIFIED_ISO}). Spot a
                renovation, renamed ballpark, or seating-chart change? Let us know via our{' '}
                <Link href="/contact" className="font-semibold text-brand-800 underline underline-offset-2">
                  Contact page
                </Link>{' '}
                or the inaccuracy-report tool on any stadium page.
              </li>
              <li>
                The Shadium is an independent tool and is <strong>not affiliated with</strong> MLB,
                MiLB, the NFL, or any team.
              </li>
            </ul>
          </section>

          {/* 7. Explore Related Guides & Provenance */}
          <section className="rounded-[14px] border border-slate-200 bg-white p-6 md:p-7 shadow-card">
            <div className="flex items-center gap-3 mb-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-brand-50 text-brand-700 shrink-0">
                <ShieldCheckIcon size={19} />
              </span>
              <h2 className="font-display text-xl font-bold text-brand-900 m-0">
                Explore Our Guides, Provenance &amp; Editorial Standards
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              <Link
                href="/about"
                className="flex items-center justify-between gap-2 rounded-[10px] border border-slate-200 bg-canvas px-4 py-3 font-semibold text-brand-900 hover:border-brand-400 hover:bg-brand-50 transition-colors"
              >
                <span>About The Shadium &amp; Editorial Policy</span>
                <ArrowRightIcon size={15} className="text-brand-700 shrink-0" />
              </Link>
              <Link
                href="/attributions"
                className="flex items-center justify-between gap-2 rounded-[10px] border border-slate-200 bg-canvas px-4 py-3 font-semibold text-brand-900 hover:border-brand-400 hover:bg-brand-50 transition-colors"
              >
                <span>Data Sources &amp; Attributions</span>
                <ArrowRightIcon size={15} className="text-brand-700 shrink-0" />
              </Link>
              <Link
                href="/guide/best-shaded-seats-mlb"
                className="flex items-center justify-between gap-2 rounded-[10px] border border-slate-200 bg-canvas px-4 py-3 font-semibold text-brand-900 hover:border-brand-400 hover:bg-brand-50 transition-colors"
              >
                <span>Best Shaded Seats at All 30 MLB Ballparks</span>
                <ArrowRightIcon size={15} className="text-brand-700 shrink-0" />
              </Link>
              <Link
                href="/guide/best-shaded-seats-nfl"
                className="flex items-center justify-between gap-2 rounded-[10px] border border-slate-200 bg-canvas px-4 py-3 font-semibold text-brand-900 hover:border-brand-400 hover:bg-brand-50 transition-colors"
              >
                <span>Best Shaded Seats at All 30 NFL Stadiums</span>
                <ArrowRightIcon size={15} className="text-brand-700 shrink-0" />
              </Link>
              <Link
                href="/guide/mlb-retractable-roof-twilight-glare"
                className="flex items-center justify-between gap-2 rounded-[10px] border border-slate-200 bg-canvas px-4 py-3 font-semibold text-brand-900 hover:border-brand-400 hover:bg-brand-50 transition-colors"
              >
                <span>MLB Retractable Roof &amp; Twilight Glare Guide</span>
                <ArrowRightIcon size={15} className="text-brand-700 shrink-0" />
              </Link>
              <Link
                href="/contact"
                className="flex items-center justify-between gap-2 rounded-[10px] border border-slate-200 bg-canvas px-4 py-3 font-semibold text-brand-900 hover:border-brand-400 hover:bg-brand-50 transition-colors"
              >
                <span>Report a Venue Update or Correction</span>
                <ArrowRightIcon size={15} className="text-brand-700 shrink-0" />
              </Link>
            </div>
          </section>

          <div className="rounded-[14px] border border-slate-200 bg-white p-6 flex flex-wrap items-center justify-between gap-4 shadow-card">
            <p className="text-base font-semibold text-ink-900 m-0">
              Ready to pick your seats?
            </p>
            <Link
              href="/stadiums"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-[10px] bg-brand-700 text-white font-semibold text-sm hover:bg-brand-800 transition-colors"
            >
              <span>Browse all {stats.totalVenues} stadium sun guides</span>
              <ArrowRightIcon size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

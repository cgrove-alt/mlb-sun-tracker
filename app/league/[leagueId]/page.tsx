import { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import Link from 'next/link';
import {
  getVenuesByLeague,
  getLeagueInfo,
  getAllLeagues,
} from '../../../src/data/unifiedVenues';
import { SafeSchema } from '../../../components/SafeSchema';
import {
  addressCountryForState,
  buildPageMetadata,
  SITE_URL,
  SITE_WEBSITE_ID,
} from '../../../src/utils/pageMetadata';
import {
  BaseballIcon,
  CalendarIcon,
  ChevronRightIcon,
  ClockIcon,
  FootballIcon,
  StadiumIcon,
} from '../../../src/components/Icons';
import { VenueIconSprite, VenueSpriteIcon } from '../../../components/VenueIconSprite';
import LeagueClient from './LeagueClient';

function to12Hour(time: string): string {
  const [h, m = '00'] = time.split(':');
  const hour = parseInt(h, 10);
  if (Number.isNaN(hour)) return time;
  const period = hour >= 12 ? 'PM' : 'AM';
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${h12}:${m.padStart(2, '0')} ${period}`;
}

function titleCase(s: string): string {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

interface LeaguePageProps {
  params: Promise<{
    leagueId: string;
  }>;
}

export async function generateStaticParams() {
  return getAllLeagues().map((league) => ({
    leagueId: league.toLowerCase(),
  }));
}

function leagueShadeSummary(leagueKey: string, venuesPhrase: string): string {
  if (leagueKey === 'MLB') return `Every section in sun or shade, inning by inning, at ${venuesPhrase} MLB ballparks.`;
  if (leagueKey === 'NFL') return `Sun and shade guides for ${venuesPhrase} NFL stadiums: which sideline shades first, where we've measured the field's direction.`;
  return `Sun and shade guides for ${venuesPhrase} Minor League Baseball parks: which side tends to shade first at a day game.`;
}

/**
 * Meta description for league hubs: includes the venue count and a game-time
 * call to action so the SERP snippet stays specific (~120–155 chars).
 * (Not exported: Next.js page modules may only export route config/metadata.)
 */
function leagueMetaDescription(leagueKey: string, venueCount: number): string {
  const venuesPhrase = `all ${venueCount}`;
  if (leagueKey === 'MLB') {
    return `${leagueShadeSummary(leagueKey, venuesPhrase)} Pick your park and game time to find shaded seats before you buy.`;
  }
  if (leagueKey === 'NFL') {
    return `Sun and shade guides for ${venuesPhrase} NFL team stadiums: which sideline shades first at early and late afternoon kickoffs, plus roof and glare notes.`;
  }
  return `${leagueShadeSummary(leagueKey, venuesPhrase)} Find shade by game time.`;
}

export async function generateMetadata({ params }: LeaguePageProps): Promise<Metadata> {
  const { leagueId } = await params;
  const normalizedSlug = leagueId.toLowerCase();
  const leagueKey = normalizedSlug === 'milb' ? 'MiLB' : leagueId.toUpperCase();
  const league = getLeagueInfo(leagueKey);

  if (!league) {
    return {
      title: 'League Not Found | The Shadium',
      robots: { index: false, follow: false },
    };
  }

  const title = `${league.name} Stadium Shade Guide | The Shadium`;
  const description = leagueMetaDescription(leagueKey, getVenuesByLeague(leagueKey).length);

  return buildPageMetadata({
    title,
    description,
    path: `/league/${normalizedSlug}`,
    hasSegmentOgImage: true,
  });
}

function LeagueBadgeIcon({ leagueKey, size = 18 }: { leagueKey: string; size?: number }) {
  if (leagueKey === 'NFL') return <FootballIcon size={size} />;
  if (leagueKey === 'MLB') return <BaseballIcon size={size} />;
  return <StadiumIcon size={size} />;
}

export default async function LeaguePage({ params }: LeaguePageProps) {
  const { leagueId } = await params;
  const normalizedSlug = leagueId.toLowerCase();
  if (leagueId !== normalizedSlug) {
    permanentRedirect(`/league/${normalizedSlug}`);
  }

  const leagueKey = normalizedSlug === 'milb' ? 'MiLB' : leagueId.toUpperCase();
  const league = getLeagueInfo(leagueKey);
  const venues = getVenuesByLeague(leagueKey);

  if (!league) {
    notFound();
  }

  const pageUrl = `${SITE_URL}/league/${normalizedSlug}`;
  const collectionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `${league.name} Stadium Shade Guide`,
    description: leagueShadeSummary(leagueKey, `all ${venues.length}`),
    url: pageUrl,
    isPartOf: {
      '@type': 'WebSite',
      '@id': SITE_WEBSITE_ID,
      name: 'The Shadium',
      url: SITE_URL,
    },
    about: {
      '@type': 'SportsOrganization',
      name: league.name,
      sport: league.sport,
    },
    mainEntity: {
      '@type': 'ItemList',
      name: `${league.name} Venues`,
      numberOfItems: venues.length,
      itemListElement: venues.map((venue, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${SITE_URL}/stadium/${venue.id}`,
        name: venue.name,
        item: {
          '@type': 'StadiumOrArena',
          '@id': `${SITE_URL}/stadium/${venue.id}#stadium`,
          name: venue.name,
          url: `${SITE_URL}/stadium/${venue.id}`,
          address: {
            '@type': 'PostalAddress',
            addressLocality: venue.city,
            addressRegion: venue.state,
            addressCountry: addressCountryForState(venue.state),
          },
        },
      })),
    },
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'All Stadiums', item: `${SITE_URL}/stadiums` },
      { '@type': 'ListItem', position: 3, name: league.name, item: pageUrl },
    ],
  };

  const isFootball = league.sport === 'football';

  return (
    <div className="min-h-screen bg-canvas">
      <SafeSchema schema={collectionJsonLd} />
      <SafeSchema schema={breadcrumbJsonLd} />
      <VenueIconSprite />

      <div className="max-w-[1200px] mx-auto px-5 pt-6 pb-16">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-ink-600 mb-5" aria-label="Breadcrumb">
          <Link href="/" className="font-medium hover:text-brand-700 hover:underline">Home</Link>
          <ChevronRightIcon size={14} className="text-ink-500" />
          <Link href="/stadiums" className="font-medium hover:text-brand-700 hover:underline">All Stadiums</Link>
          <ChevronRightIcon size={14} className="text-ink-500" />
          <span className="font-semibold text-ink-900">{league.name}</span>
        </nav>

        {/* Unified Stadium Shade Navy Hero Band */}
        <section
          className="relative overflow-hidden rounded-[20px] px-6 py-9 md:px-10 md:py-11 mb-10 text-white shadow-elevated"
          style={{
            background:
              'radial-gradient(ellipse 68% 85% at 88% -8%, rgba(245, 158, 11, 0.2), transparent 62%), linear-gradient(135deg, #0b1f3a 0%, #102f57 52%, #15437d 100%)',
          }}
        >
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-white/15 border border-white/20 text-amber-100 mb-4">
              <LeagueBadgeIcon leagueKey={leagueKey} size={14} />
              <span>{leagueKey} Directory</span>
            </span>
            <h1 className="font-display text-balance font-extrabold tracking-tight text-white text-[clamp(1.85rem,3.4vw,2.75rem)] leading-[1.12] mb-3">
              {league.name} Stadium Shade Guide
            </h1>
            <p className="text-base md:text-lg text-slate-100 leading-relaxed max-w-2xl">
              {leagueShadeSummary(leagueKey, `all ${venues.length}`)}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-7 pt-6 border-t border-white/15">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-300">Sport</div>
              <div className="font-display text-lg font-bold text-white mt-0.5">{titleCase(league.sport)}</div>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-300">Season</div>
              <div className="font-display text-lg font-bold text-white mt-0.5">
                {league.season.start} – {league.season.end}
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-300">Coverage</div>
              <div className="font-display text-lg font-bold text-white tabular-nums mt-0.5">
                {leagueKey === 'NFL' ? `${venues.length} teams (30 stadiums)` : `${venues.length} stadiums`}
              </div>
            </div>
          </div>
        </section>

        {leagueKey === 'NFL' && (
          <section aria-label="NFL shade comparison guide" className="mb-10">
            <Link
              href="/guide/best-shaded-seats-nfl"
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[14px] border border-brand-200 border-l-4 border-l-brand-700 bg-brand-50 px-6 py-5 shadow-card hover:border-brand-600 hover:-translate-y-0.5 transition-all"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-[10px] bg-white text-brand-700 shrink-0 shadow-xs">
                  <VenueSpriteIcon name="football" size={20} />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-bold uppercase tracking-wider text-brand-700 mb-0.5">
                    30-Stadium NREL Comparison Hub
                  </div>
                  <div className="font-display font-bold text-brand-900 text-lg leading-snug">
                    Best Shaded Seats at All 30 NFL Stadiums (32 Teams)
                  </div>
                  <p className="text-sm text-ink-700 mt-1 mb-0">
                    Compare early and late local kickoff shaded sidelines, permanent canopy coverage (Hard Rock,
                    Lumen, Highmark), translucent ETFE glare (SoFi, U.S. Bank, Allegiant), and downloadable CSV/JSON data.
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-800 group-hover:text-brand-900 whitespace-nowrap shrink-0">
                <span>View Comparison Table</span>
                <VenueSpriteIcon name="arrow-right" size={16} className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </section>
        )}

        {leagueKey === 'MLB' && (
          <section aria-label="MLB shade comparison guides" className="mb-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Link
                href="/guide/best-shaded-seats-mlb"
                className="group flex items-start justify-between gap-4 rounded-[14px] border border-brand-200 border-l-4 border-l-brand-700 bg-brand-50 px-5 py-4 shadow-card hover:border-brand-600 hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-white text-brand-700 shrink-0 shadow-xs mt-0.5">
                    <VenueSpriteIcon name="stadium" size={18} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold uppercase tracking-wider text-brand-700">30-Park Day &amp; 4 PM Table</div>
                    <div className="font-display font-bold text-brand-900 text-base leading-snug mt-0.5">
                      Best Shaded Seats at All 30 MLB Ballparks
                    </div>
                    <p className="text-xs text-ink-700 mt-1 mb-0">
                      Side-by-side roof types, field bearings, 1:05 PM &amp; 4:05 PM earliest-shading sides, and covered tiers.
                    </p>
                  </div>
                </div>
                <VenueSpriteIcon name="arrow-right" size={17} className="text-brand-700 shrink-0 mt-1 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/guide/mlb-retractable-roof-twilight-glare"
                className="group flex items-start justify-between gap-4 rounded-[14px] border border-amber-200 border-l-4 border-l-sun-600 bg-sun-50 px-5 py-4 shadow-card hover:border-sun-600 hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-white text-sun-700 shrink-0 shadow-xs mt-0.5">
                    <VenueSpriteIcon name="sun" size={18} />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold uppercase tracking-wider text-amber-900">Roof &amp; 7 PM Night Glare</div>
                    <div className="font-display font-bold text-brand-900 text-base leading-snug mt-0.5">
                      MLB Retractable-Roof &amp; Twilight Glare Matrix
                    </div>
                    <p className="text-xs text-ink-700 mt-1 mb-0">
                      All 7 retractable-roof parks plus Tropicana Field, and NREL 7:05 PM setting-sun glare for June, August &amp; September.
                    </p>
                  </div>
                </div>
                <VenueSpriteIcon name="arrow-right" size={17} className="text-amber-900 shrink-0 mt-1 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          </section>
        )}

        <section aria-labelledby="league-venues-heading" className="mb-12">
          <div className="mb-5">
            <h2
              id="league-venues-heading"
              className="font-display text-2xl font-extrabold tracking-tight text-ink-900"
            >
              Browse {league.name} Venues
            </h2>
            <p className="text-sm text-ink-600 mt-1">
              Filter by city, team, roof type, or capacity to jump straight to any stadium&apos;s sun guide.
            </p>
          </div>
          <LeagueClient
            leagueName={league.name}
            showLevelFilter={leagueKey === 'MiLB'}
            venues={venues.map((v) => ({
              id: v.id,
              name: v.name,
              team: v.team,
              city: v.city,
              state: v.state,
              capacity: v.capacity,
              roof: v.roof || 'open',
              level: v.level,
            }))}
          />
        </section>

        <section className="mb-12 pt-8 border-t border-slate-200">
          <div className="mb-5">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink-900">
              {titleCase(league.sport)} Shade Tips
            </h2>
            <p className="text-sm text-ink-600 mt-1">
              How start time and solar season change shadow angles across {leagueKey} venues.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-white rounded-[14px] border border-slate-200 p-6 shadow-card">
              <div className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-brand-50 text-brand-700 mb-3">
                <ClockIcon size={19} />
              </div>
              <h3 className="font-display text-lg font-bold text-brand-900 mb-3">
                Best Game Times for Shade
              </h3>
              <ul className="space-y-2.5 text-sm leading-relaxed">
                {league.typicalGameTimes.map((time: string) => (
                  <li key={time} className="text-ink-700">
                    <span className="font-semibold text-ink-900 tabular-nums">{to12Hour(time)}</span> —{' '}
                    {parseInt(time.split(':')[0], 10) < 15
                      ? 'Day game (highest sun exposure)'
                      : parseInt(time.split(':')[0], 10) < 18
                        ? 'Late afternoon (longer shadows across the bowl)'
                        : 'Evening / prime time (minimal sun; sets early or before kickoff)'}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-[14px] border border-slate-200 p-6 shadow-card">
              <div className="inline-flex items-center justify-center w-9 h-9 rounded-[10px] bg-sun-50 text-sun-700 mb-3">
                <CalendarIcon size={19} />
              </div>
              <h3 className="font-display text-lg font-bold text-brand-900 mb-3">
                Season Considerations
              </h3>
              {isFootball ? (
                <ul className="space-y-2.5 text-sm leading-relaxed">
                  <li className="text-ink-700">
                    <strong className="text-ink-900">Early season (September):</strong> Highest sun angle and warmest afternoon kickoffs.
                  </li>
                  <li className="text-ink-700">
                    <strong className="text-ink-900">Mid-season (October–November):</strong> Lower sun angle throws longer shadows across sidelines.
                  </li>
                  <li className="text-ink-700">
                    <strong className="text-ink-900">Late season (December–February):</strong> Lowest sun angle of the year; direct sun can be welcome in cold weather.
                  </li>
                </ul>
              ) : (
                <ul className="space-y-2.5 text-sm leading-relaxed">
                  <li className="text-ink-700">
                    <strong className="text-ink-900">Early season ({league.season.start}):</strong> Lower sun angle brings earlier shade.
                  </li>
                  <li className="text-ink-700">
                    <strong className="text-ink-900">Mid-season (June–August):</strong> Highest sun angle and peak UV exposure.
                  </li>
                  <li className="text-ink-700">
                    <strong className="text-ink-900">Late season ({league.season.end}):</strong> Lower sun angle improves natural stand shade.
                  </li>
                </ul>
              )}
            </div>
          </div>
        </section>

        <section className="pt-8 border-t border-slate-200">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink-900 mb-4">
            Other Leagues
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {getAllLeagues()
              .filter((l) => l !== leagueKey)
              .map((otherLeague) => {
                const otherLeagueInfo = getLeagueInfo(otherLeague);
                const otherCount = getVenuesByLeague(otherLeague).length;
                return (
                  <Link
                    key={otherLeague}
                    href={`/league/${otherLeague.toLowerCase()}`}
                    className="group flex items-center justify-between gap-4 bg-white rounded-[14px] border border-slate-200 px-5 py-4 shadow-card hover:border-brand-600 hover:-translate-y-0.5 transition-all"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="inline-flex items-center justify-center w-10 h-10 rounded-[10px] bg-brand-50 text-brand-700 shrink-0">
                        <LeagueBadgeIcon leagueKey={otherLeague} size={19} />
                      </span>
                      <div className="min-w-0">
                        <div className="font-display font-bold text-brand-900 text-base truncate">
                          {otherLeagueInfo?.name}
                        </div>
                        <div className="text-xs font-medium text-ink-600 tabular-nums">
                          {otherCount} {otherLeague === 'NFL' ? 'team guides' : 'venues'}
                        </div>
                      </div>
                    </div>
                    <VenueSpriteIcon name="arrow-right" size={17} className="text-brand-700 shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                );
              })}
          </div>
        </section>
      </div>
    </div>
  );
}

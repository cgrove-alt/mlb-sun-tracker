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
  const description = leagueShadeSummary(leagueKey, 'all');

  return buildPageMetadata({
    title,
    description,
    path: `/league/${normalizedSlug}`,
    hasSegmentOgImage: true,
  });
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
    <div className="league-page">
      <SafeSchema schema={collectionJsonLd} />
      <SafeSchema schema={breadcrumbJsonLd} />
      <div className="container mx-auto px-4 py-8">
        <nav className="flex flex-wrap items-center gap-3 text-sm text-ink-700 mb-6" aria-label="Breadcrumb">
          <Link href="/" className="hover:underline">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/stadiums" className="hover:underline">All Stadiums</Link>
          <span aria-hidden="true">/</span>
          <span>{league.name}</span>
        </nav>

        <div className="flex min-w-0 items-center justify-between py-4 mb-6">
          <div className="min-w-0">
            <h1 className="text-balance font-semibold text-ink-800 text-[clamp(1.75rem,2vw+1rem,2.5rem)] break-words">
              {league.name} Stadium Shade Guide
            </h1>
            <p className="text-base text-ink-700 mt-2 max-w-prose">
              {leagueShadeSummary(leagueKey, `all ${venues.length}`)}
            </p>
          </div>
        </div>
        <div className="rounded-xl border bg-blue-50 p-4 md:p-5 shadow-sm mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 text-sm">
            <div>
              <strong>Sport:</strong> {titleCase(league.sport)}
            </div>
            <div>
              <strong>Season:</strong> {league.season.start} – {league.season.end}
            </div>
            <div>
              <strong>Venues:</strong> {leagueKey === 'NFL' ? `${venues.length} teams (30 stadiums)` : `${venues.length} stadiums`}
            </div>
          </div>
        </div>

        <section aria-labelledby="league-venues-heading">
          <h2 id="league-venues-heading" className="text-2xl font-semibold mb-4">
            Browse {league.name} Venues
          </h2>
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

        <section className="mb-8 mt-10">
          <h2 className="text-2xl font-semibold mb-4">
            {titleCase(league.sport)} Shade Tips
          </h2>
          <div className="rounded-xl border bg-gray-50 p-4 md:p-5 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">Best Game Times for Shade</h3>
                <ul className="space-y-1">
                  {league.typicalGameTimes.map((time: string) => (
                    <li key={time} className="text-ink-700">
                      {to12Hour(time)} — {
                        parseInt(time.split(':')[0], 10) < 15
                          ? 'Day game (highest sun exposure)'
                          : parseInt(time.split(':')[0], 10) < 18
                          ? 'Late afternoon (longer shadows across the bowl)'
                          : 'Evening / prime time (minimal sun; sets early or before kickoff)'
                      }
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2">Season Considerations</h3>
                {isFootball ? (
                  <ul className="space-y-1">
                    <li className="text-ink-700">Early season (September): Highest sun angle and warmest afternoon kickoffs</li>
                    <li className="text-ink-700">Mid-season (October–November): Lower sun angle throws longer shadows across sidelines</li>
                    <li className="text-ink-700">Late season (December–February): Lowest sun angle of the year; direct sun can be welcome in cold weather</li>
                  </ul>
                ) : (
                  <ul className="space-y-1">
                    <li className="text-ink-700">Early season ({league.season.start}): Lower sun angle brings earlier shade</li>
                    <li className="text-ink-700">Mid-season (June–August): Highest sun angle and peak UV exposure</li>
                    <li className="text-ink-700">Late season ({league.season.end}): Lower sun angle improves natural stand shade</li>
                  </ul>
                )}
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Other Leagues</h2>
          <div className="flex flex-wrap gap-4">
            {getAllLeagues()
              .filter((l) => l !== leagueKey)
              .map((otherLeague) => {
                const otherLeagueInfo = getLeagueInfo(otherLeague);
                return (
                  <Link
                    key={otherLeague}
                    href={`/league/${otherLeague.toLowerCase()}`}
                    className="px-4 py-2 bg-blue-100 text-blue-800 rounded-lg hover:bg-blue-200 transition-colors"
                  >
                    {otherLeagueInfo?.name}
                  </Link>
                );
              })}
          </div>
        </section>
      </div>
    </div>
  );
}

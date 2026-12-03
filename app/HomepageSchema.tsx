import { SafeSchema } from '../components/SafeSchema';
import { VENUE_COUNT, MLB_COUNT, MILB_COUNT, NFL_COUNT } from '../src/data/venueCount';
import {
  SITE_URL,
  SITE_NAME,
  SITE_ORG_ID,
  SITE_WEBSITE_ID,
  SITE_WEBAPP_ID,
} from '../src/utils/pageMetadata';
import { HOMEPAGE_FAQS, type HomepageFaqItem } from './homepageFaqs';

export { HOMEPAGE_FAQS, type HomepageFaqItem };

const SITE_HOMEPAGE_ID = `${SITE_URL}/#webpage`;

const graphSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': SITE_ORG_ID,
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/logo512.png`,
        width: 512,
        height: 512,
      },
      description:
        'The Shadium shows which seats are in the sun or the shade at MLB, MiLB and NFL venues, for any game.',
      knowsAbout: [
        'Stadium solar position modeling',
        'NREL Solar Position Algorithm (SPA)',
        'USGS 3DEP airborne lidar stadium geometry',
        'MLB ballpark sun and shade analysis',
        'NFL stadium sideline shade analysis',
        'MiLB ballpark day-game shade guides',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        email: 'support@theshadium.com',
        contactType: 'Customer Support',
      },
    },
    {
      '@type': 'WebSite',
      '@id': SITE_WEBSITE_ID,
      name: SITE_NAME,
      url: SITE_URL,
      publisher: { '@id': SITE_ORG_ID },
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${SITE_URL}/stadiums?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'WebPage',
      '@id': SITE_HOMEPAGE_ID,
      url: SITE_URL,
      name: 'The Shadium | Find Shaded Seats at MLB, NFL & MiLB Games',
      isPartOf: { '@id': SITE_WEBSITE_ID },
      about: { '@id': SITE_WEBAPP_ID },
      publisher: { '@id': SITE_ORG_ID },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['#home-hero-heading', '#home-methodology-title', '.home-methodology-lead'],
      },
    },
    {
      '@type': 'WebApplication',
      '@id': SITE_WEBAPP_ID,
      name: SITE_NAME,
      alternateName: 'Shadium Sports Venue Shade Finder',
      description: `Sun and shade for every section at all ${MLB_COUNT} MLB ballparks, for any game, plus sun and shade guides for ${VENUE_COUNT} sports venues across MLB, MiLB, and the NFL.`,
      url: SITE_URL,
      applicationCategory: 'SportsApplication',
      operatingSystem: 'All',
      isPartOf: { '@id': SITE_WEBSITE_ID },
      creator: { '@id': SITE_ORG_ID },
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      featureList: [
        'Date-specific solar position via NREL SPA',
        'Every MLB section in sun or shade, inning by inning',
        'High, Medium or Low confidence for each section answer',
        'Upcoming NFL and MiLB game shade lookup',
        `${MLB_COUNT} MLB ballparks coverage`,
        `${MILB_COUNT} MiLB parks coverage`,
        `${NFL_COUNT} NFL team guides across 30 stadiums`,
      ],
    },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOMEPAGE_FAQS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

export default function HomepageSchema() {
  return (
    <>
      <SafeSchema schema={graphSchema} />
      <SafeSchema schema={faqSchema} />
    </>
  );
}

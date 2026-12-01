import { SafeSchema } from '../components/SafeSchema';
import { VENUE_COUNT, MLB_COUNT, MILB_COUNT, NFL_COUNT } from '../src/data/venueCount';
import {
  SITE_URL,
  SITE_NAME,
  SITE_ORG_ID,
  SITE_WEBSITE_ID,
  SITE_WEBAPP_ID,
} from '../src/utils/pageMetadata';

export interface HomepageFaqItem {
  question: string;
  answer: string;
}

/**
 * Single source of truth for the homepage FAQ: rendered visibly in
 * `app/HomePage.tsx` AND emitted as `FAQPage` JSON-LD below so visible content
 * and structured data can never diverge.
 */
export const HOMEPAGE_FAQS: HomepageFaqItem[] = [
  {
    question: 'How do I know if my seats are in the shade?',
    answer:
      'Pick your stadium and game. At every MLB ballpark the map shows each section in sun or shade through the game, inning by inning, and lists the sections with the most shade. Tap your section to see how its shade changes.',
  },
  {
    question: 'Which MLB stadium seats have the most shade?',
    answer:
      'Seats under a deck or roof stay shaded all game. In the open seats it depends on the start time and which way the stands face: in the afternoon, the stands with the sun behind them shade first. Each park\'s map shows which sections, for your game.',
  },
  {
    question: 'Are field level seats ever shaded?',
    answer:
      'Yes. Rows under the deck above are shaded, and as the sun drops the shade creeps forward from the back rows, so the front rows are the last to shade. The map shows when it reaches yours.',
  },
  {
    question: 'How accurate is The Shadium\'s shade model?',
    answer:
      'The sun\'s position comes from NREL\'s Solar Position Algorithm. At most MLB parks the stands, decks and roofs are measured from USGS lidar scans; at the rest they are estimated. Each section\'s answer is labelled High, Medium or Low confidence, by whether it still holds if those measurements are off.',
  },
  {
    question: 'Is The Shadium free to use?',
    answer:
      'Yes, The Shadium is completely free to use for finding shaded seats at MLB, NFL, and MiLB stadiums. No registration or payment required.',
  },
];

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

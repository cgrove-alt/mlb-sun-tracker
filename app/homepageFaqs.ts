export interface HomepageFaqItem {
  question: string;
  answer: string;
}

/**
 * Single source of truth for the homepage FAQ: rendered visibly in
 * `app/HomePage.tsx` AND emitted as `FAQPage` JSON-LD in `app/HomepageSchema.tsx`
 * so visible content and structured data can never diverge.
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

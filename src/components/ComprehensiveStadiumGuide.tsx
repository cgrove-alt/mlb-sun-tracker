import React from 'react';
import { StadiumGuide } from '../data/stadiumGuides';
import { getUnifiedVenueById, type UnifiedVenue } from '../data/unifiedVenues';
import {
  CheckIcon,
  ClockIcon,
  CloudIcon,
  DropletIcon,
  HelpCircleIcon,
  SunIcon,
} from './Icons';
import StadiumTitleBlock from './StadiumTitleBlock';
import { StadiumTitleData } from './StadiumTitleBlock';
import { FidelityNotice } from './FidelityNotice';
import type { KickoffSunSides } from '../utils/nflSunSide';
import { isFieldAxisMeasured } from '../data/nflOrientationMeasurements';
import { MILB_FIELD_DIRECTIONS } from '../data/milbOrientationMeasurements';
import { ShadeAnswer } from './ShadeAnswer';
import VenueGameLookupDynamic from './VenueGameLookupDynamic';
import './StadiumGuide.css';

export interface GuideFaqItem {
  question: string;
  answer: string;
}

export interface ComprehensiveStadiumGuideProps {
  stadiumId: string;
  // Server-resolved venue record so callers avoid re-querying.
  venue?: UnifiedVenue;
  // Server-resolved orientation measurement flag (true when compass bearing is verified/measured).
  orientationMeasured?: boolean;
  // Guide + fidelity note are passed in by the server.
  guide: StadiumGuide | undefined;
  // Precomputed fidelity note (see FidelityNotice). null/undefined = no note.
  fidelityNote?: string | null;
  // NFL only: which sideline has the sun at its back, worked out on the server.
  nflSunSides?: KickoffSunSides;
  // MiLB only: the sides of the park that shade first at a day game, worked out on the server.
  milbShadeSides?: string[];
  // NFL only: whether the field compass axis is measured.
  fieldAxisMeasured?: boolean;
  // Visible FAQs matching FAQPage JSON-LD verbatim.
  faqs?: GuideFaqItem[];
  // When false, the guide's own title block (H1) is suppressed.
  showTitleBlock?: boolean;
}

/** A block with nothing in it shows no heading. */
const some = (list?: unknown[]) => Boolean(list?.length);

const nonEmptyText = (text?: string | null) => Boolean(text && text.trim().length > 0);

const hasStreetAddress = (addr?: string) => Boolean(addr && /^\d+\s|^One\s/i.test(addr.trim()));

function hasMeasuredOrientation(id: string, league: 'MLB' | 'NFL' | 'MiLB'): boolean {
  if (league === 'NFL') return isFieldAxisMeasured(id);
  if (league === 'MiLB') {
    const dir = MILB_FIELD_DIRECTIONS[id];
    return dir ? dir.method !== 'unverified' : true;
  }
  return true;
}

const ComprehensiveStadiumGuide: React.FC<ComprehensiveStadiumGuideProps> = ({
  stadiumId,
  venue: venueProp,
  orientationMeasured: orientationMeasuredProp,
  guide,
  fidelityNote,
  showTitleBlock = true,
  nflSunSides,
  milbShadeSides,
  fieldAxisMeasured,
  faqs = [],
}) => {
  const venue = venueProp ?? getUnifiedVenueById(stadiumId);
  const orientationMeasured =
    orientationMeasuredProp ??
    (venue ? hasMeasuredOrientation(venue.id, venue.league) : false);

  if (!guide) {
    return (
      <div className="stadium-guide comprehensive">
        {showTitleBlock && venue && (
          <StadiumTitleBlock
            data={{
              purpose: 'shade-guide',
              stadium: { name: venue.name, id: stadiumId },
              team: { name: venue.team, league: venue.league },
              quickFacts: {
                location: { city: venue.city, state: venue.state },
                capacity: venue.capacity,
                orientation: orientationMeasured ? venue.orientation : undefined,
                roofType: venue.roof ?? 'open',
                yearBuilt: venue.opened,
                timezone: venue.timezone,
              },
            }}
            showBreadcrumb={true}
          />
        )}
        {showTitleBlock && venue && (
          <>
            <ShadeAnswer venue={venue} nflSunSides={nflSunSides} milbShadeSides={milbShadeSides} />
            <VenueGameLookupDynamic venue={venue} fieldAxisMeasured={fieldAxisMeasured} />
          </>
        )}
        <FidelityNotice note={fidelityNote} />
        {some(faqs) && (
          <section className="guide-section" aria-labelledby="venue-faq-title">
            <h2 id="venue-faq-title">Frequently Asked Questions</h2>
            <div className="faq-list">
              {faqs.map((item) => (
                <article key={item.question} className="faq-card">
                  <h3 className="faq-question">
                    <HelpCircleIcon size={17} className="faq-icon" />
                    <span>{item.question}</span>
                  </h3>
                  <p className="faq-answer">{item.answer}</p>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  const titleData: StadiumTitleData = {
    purpose: 'shade-guide',
    stadium: {
      name: venue?.name ?? guide.name,
      id: stadiumId,
    },
    team: {
      name: venue?.team ?? guide.team,
      league: venue?.league ?? 'MLB',
    },
    quickFacts: {
      location: {
        city: venue?.city ?? (guide.neighborhood.name.split(',')[0] || guide.neighborhood.name),
        state: venue?.state ?? (guide.neighborhood.name.split(',')[1]?.trim() || ''),
      },
      capacity: venue?.capacity ?? guide.capacity,
      orientation: venue && orientationMeasured ? venue.orientation : undefined,
      roofType: venue?.roof ?? 'open',
      yearBuilt: venue?.opened ?? guide.opened,
      timezone: venue?.timezone,
    },
  };

  const hasOverview =
    nonEmptyText(guide.overview?.description) ||
    some(guide.overview?.highlights) ||
    some(guide.overview?.uniqueFeatures);
  const hasWeatherPatterns = some(guide.shadeGuide?.monthlyPatterns);
  const hasClubs = some(guide.seatingGuide?.premiumSeating?.clubs);
  const hasSeatingTips = some(guide.seatingGuide?.tips);
  const hasBudgetOptions = some(guide.seatingGuide?.budgetOptions);
  const hasSeatingGuide = hasClubs || hasSeatingTips || hasBudgetOptions;

  const hasSignatureConcessions = some(guide.concessions?.signature);
  const hasLocalConcessions = some(guide.concessions?.local);
  const showAlcohol = Boolean(
    guide.concessions?.alcohol &&
      (some(guide.concessions.alcohol.beer) || some(guide.concessions.alcohol.localBreweries)),
  );
  const hasConcessions = hasSignatureConcessions || hasLocalConcessions || showAlcohol;

  const showAddress = nonEmptyText(guide.transportation?.address);
  const hasParkingLots = some(guide.parking?.lots);
  const showTransit = Boolean(
    guide.parking?.alternativeTransport &&
      (some(guide.parking.alternativeTransport.publicTransit) ||
        nonEmptyText(guide.parking.alternativeTransport.rideShare)),
  );
  const hasGettingThere = showAddress || hasParkingLots || showTransit;

  const schedule = guide.gameDay?.typicalSchedule;
  const hasGatesOpen = nonEmptyText(schedule?.gatesOpen);
  const hasFirstPitch = nonEmptyText(schedule?.firstPitch);
  const hasBattingPractice = venue?.league !== 'NFL' && nonEmptyText(schedule?.battingPractice);
  const hasSchedule = hasGatesOpen || hasFirstPitch || hasBattingPractice;
  const hasGameDayTips = some(guide.gameDay?.tips);
  const hasGameDay = hasGameDayTips || hasSchedule;

  const hasBeforeGame = some(guide.neighborhood?.beforeGame);
  const hasAfterGame = some(guide.neighborhood?.afterGame);
  const hasNeighborhoodOptions = hasBeforeGame || hasAfterGame;
  const hasNeighborhood =
    nonEmptyText(guide.neighborhood?.name) &&
    (nonEmptyText(guide.neighborhood?.description) || hasNeighborhoodOptions);

  const hasProTips =
    some(guide.proTips?.insiderTips) ||
    some(guide.proTips?.bestValue) ||
    some(guide.proTips?.hiddenGems) ||
    some(guide.proTips?.avoidThese);

  const hasHistory = Boolean(
    guide.history &&
      (some(guide.history.timeline) || some(guide.history.traditions) || some(guide.history.retired)),
  );

  return (
    <div className="stadium-guide comprehensive">
      {showTitleBlock && (
        <StadiumTitleBlock
          data={titleData}
          showBreadcrumb={true}
        />
      )}

      {/* Answer-first SSR summary + interactive upcoming-game / custom-time lookup */}
      {showTitleBlock && venue && (
        <>
          <ShadeAnswer venue={venue} nflSunSides={nflSunSides} milbShadeSides={milbShadeSides} />
          <VenueGameLookupDynamic venue={venue} fieldAxisMeasured={fieldAxisMeasured} />
        </>
      )}

      <FidelityNotice note={fidelityNote} />

      {/* Overview Section */}
      {hasOverview && (
        <section className="guide-section">
          <h2>Overview</h2>
          {nonEmptyText(guide.overview.description) && <p>{guide.overview.description}</p>}
          {some(guide.overview.highlights) && (
            <div className="highlights">
              <h3>Stadium Highlights</h3>
              <ul>
                {guide.overview.highlights.map((highlight, idx) => (
                  <li key={idx}>{highlight}</li>
                ))}
              </ul>
            </div>
          )}
          {some(guide.overview.uniqueFeatures) && (
            <div className="unique-features">
              <h3>Unique Features</h3>
              <ul>
                {guide.overview.uniqueFeatures!.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* Shade Guide Monthly Weather Section (only shown when venue has real climate data) */}
      {hasWeatherPatterns && (
        <section className="guide-section shade-guide">
          <h2>Monthly Weather Patterns</h2>
          <div className="weather-patterns">
            <div className="weather-grid">
              {guide.shadeGuide.monthlyPatterns.map((pattern, idx) => (
                <div key={idx} className="weather-month">
                  <h3>{pattern.month}</h3>
                  <div className="weather-stats">
                    <span><SunIcon size={15} /> {pattern.avgTemp}°F</span>
                    <span><DropletIcon size={15} /> {pattern.avgHumidity}%</span>
                    <span><CloudIcon size={15} /> {pattern.rainChance}% rain</span>
                  </div>
                  <p className="conditions">{pattern.typicalConditions}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Seating Guide */}
      {hasSeatingGuide && (
        <section className="guide-section seating-guide">
          <h2>Seating Guide</h2>

          {hasClubs && guide.seatingGuide.premiumSeating?.clubs && (
            <div className="premium-seating">
              <h3>Premium Seating Options</h3>
              <div className="clubs">
                <h4>Club Levels</h4>
                {guide.seatingGuide.premiumSeating.clubs.map((club, idx) => (
                  <div key={idx} className="club-info">
                    <h5>{club.name}</h5>
                    {nonEmptyText(club.access) && <p>{club.access}</p>}
                    {some(club.perks) && (
                      <ul>
                        {club.perks.map((perk, pidx) => (
                          <li key={pidx}>{perk}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {hasSeatingTips && (
            <div className="seating-tips">
              <h3>Seating Tips</h3>
              <div className="tips-grid">
                {guide.seatingGuide.tips.map((tip, idx) => (
                  <div key={idx} className={`tip-card ${tip.category}`}>
                    <div className="tip-card-head">
                      <h4>{tip.section}</h4>
                      <span className="category-badge">{tip.category}</span>
                    </div>
                    <p>{tip.tip}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {hasBudgetOptions && (
            <div className="budget-options">
              <h3>Budget-Friendly Options</h3>
              <ul>
                {guide.seatingGuide.budgetOptions.map((option, idx) => (
                  <li key={idx}>{option}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* Concessions */}
      {hasConcessions && (
        <section className="guide-section concessions">
          <h2>Food &amp; Drink</h2>

          {hasSignatureConcessions && (
            <div className="signature-items">
              <h3>Signature Items</h3>
              <ul>
                {guide.concessions.signature.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {hasLocalConcessions && (
            <div className="local-favorites">
              <h3>Local Favorites</h3>
              <ul>
                {guide.concessions.local.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {showAlcohol && guide.concessions.alcohol && (
            <div className="beverages">
              <h3>Beer &amp; Beverages</h3>
              {some(guide.concessions.alcohol.beer) && (
                <ul>
                  {guide.concessions.alcohol.beer.map((beer, idx) => (
                    <li key={idx}>{beer}</li>
                  ))}
                </ul>
              )}
              {some(guide.concessions.alcohol.localBreweries) && (
                <p>Local breweries: {guide.concessions.alcohol.localBreweries!.join(', ')}</p>
              )}
            </div>
          )}
        </section>
      )}

      {/* Transportation & Parking */}
      {hasGettingThere && (
        <section className="guide-section transportation">
          <h2>Getting There</h2>

          {showAddress && (
            <div className="address">
              <h3>{hasStreetAddress(guide.transportation.address) ? 'Address' : 'Location'}</h3>
              <p>{guide.transportation.address}</p>
            </div>
          )}

          {hasParkingLots && (
            <div className="parking">
              <h3>Parking Options</h3>
              <div className="parking-lots">
                {guide.parking.lots.map((lot, idx) => (
                  <div key={idx} className="lot-info">
                    <h4>{lot.name}</h4>
                    <div className="lot-details">
                      <span>Distance: {lot.distance}</span>
                      <span>Price: {lot.price}</span>
                      {lot.covered && (
                        <span className="lot-pill">
                          <CheckIcon size={13} /> Covered
                        </span>
                      )}
                      {lot.shadedSpots && (
                        <span className="lot-pill">
                          <CheckIcon size={13} /> Shaded spots
                        </span>
                      )}
                    </div>
                    {lot.tip && <p className="tip">{lot.tip}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {showTransit && guide.parking.alternativeTransport && (
            <div className="alternative-transport">
              <h3>Alternative Transportation</h3>
              {some(guide.parking.alternativeTransport.publicTransit) && (
                <div>
                  <h4>Public Transit</h4>
                  <ul>
                    {guide.parking.alternativeTransport.publicTransit!.map((option, idx) => (
                      <li key={idx}>{option}</li>
                    ))}
                  </ul>
                </div>
              )}
              {nonEmptyText(guide.parking.alternativeTransport.rideShare) && (
                <p><strong>Ride Share:</strong> {guide.parking.alternativeTransport.rideShare}</p>
              )}
            </div>
          )}
        </section>
      )}

      {/* Game Day Tips */}
      {hasGameDay && (
        <section className="guide-section gameday">
          <h2>Game Day Information</h2>
          {hasGameDayTips && (
            <div className="tips-grid">
              {guide.gameDay.tips.map((tip, idx) => (
                <div key={idx} className={`gameday-tip ${tip.category}`}>
                  <h3>{tip.title}</h3>
                  <p>{tip.description}</p>
                </div>
              ))}
            </div>
          )}

          {hasSchedule && schedule && (
            <div className="schedule">
              <h3>Typical Game Day Schedule</h3>
              <ul>
                {hasGatesOpen && (
                  <li><ClockIcon size={15} /> Gates Open: {schedule.gatesOpen}</li>
                )}
                {hasFirstPitch && (
                  <li>
                    <ClockIcon size={15} /> {venue?.league === 'NFL' ? 'Kickoff' : 'First Pitch'}:{' '}
                    {schedule.firstPitch}
                  </li>
                )}
                {hasBattingPractice && (
                  <li><ClockIcon size={15} /> Batting Practice: {schedule.battingPractice}</li>
                )}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* Neighborhood */}
      {hasNeighborhood && (
        <section className="guide-section neighborhood">
          <h2>Neighborhood: {guide.neighborhood.name}</h2>
          {nonEmptyText(guide.neighborhood.description) && <p>{guide.neighborhood.description}</p>}

          {hasNeighborhoodOptions && (
            <div className="neighborhood-options">
              {hasBeforeGame && (
                <div className="before-game">
                  <h3>Before the Game</h3>
                  <ul>
                    {guide.neighborhood.beforeGame.map((place, idx) => (
                      <li key={idx}>{place}</li>
                    ))}
                  </ul>
                </div>
              )}

              {hasAfterGame && (
                <div className="after-game">
                  <h3>After the Game</h3>
                  <ul>
                    {guide.neighborhood.afterGame.map((place, idx) => (
                      <li key={idx}>{place}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* Pro Tips */}
      {hasProTips && (
        <section className="guide-section pro-tips">
          <h2>Insider Tips</h2>

          {some(guide.proTips.insiderTips) && (
            <div className="insider-tips">
              <h3>Pro Tips</h3>
              <ul>
                {guide.proTips.insiderTips.map((tip, idx) => (
                  <li key={idx}>{tip}</li>
                ))}
              </ul>
            </div>
          )}

          {some(guide.proTips.bestValue) && (
            <div className="best-value">
              <h3>Best Value</h3>
              <ul>
                {guide.proTips.bestValue.map((tip, idx) => (
                  <li key={idx}>{tip}</li>
                ))}
              </ul>
            </div>
          )}

          {some(guide.proTips.hiddenGems) && (
            <div className="hidden-gems">
              <h3>Hidden Gems</h3>
              <ul>
                {guide.proTips.hiddenGems.map((gem, idx) => (
                  <li key={idx}>{gem}</li>
                ))}
              </ul>
            </div>
          )}

          {some(guide.proTips.avoidThese) && (
            <div className="avoid-these">
              <h3>Things to Avoid</h3>
              <ul>
                {guide.proTips.avoidThese.map((avoid, idx) => (
                  <li key={idx}>{avoid}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      {/* History */}
      {hasHistory && guide.history && (
        <section className="guide-section history">
          <h2>Stadium History</h2>

          {some(guide.history.timeline) && (
            <div className="timeline">
              <h3>Timeline</h3>
              <div className="timeline-events">
                {guide.history.timeline!.map((event, idx) => (
                  <div key={idx} className="timeline-event">
                    <span className="year">{event.year}</span>
                    <span className="event">{event.event}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {some(guide.history.traditions) && (
            <div className="traditions">
              <h3>Stadium Traditions</h3>
              {guide.history.traditions!.map((tradition, idx) => (
                <div key={idx} className="tradition">
                  <h4>{tradition.name}</h4>
                  <p>{tradition.description}</p>
                </div>
              ))}
            </div>
          )}

          {some(guide.history.retired) && (
            <div className="retired-numbers">
              <h3>Retired Numbers</h3>
              <div className="numbers-grid">
                {guide.history.retired!.map((retired, idx) => (
                  <div key={idx} className="retired-number">
                    <span className="number">#{retired.number}</span>
                    <span className="player">{retired.player}</span>
                    <span className="year">({retired.year})</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Visible Frequently Asked Questions (synced 1:1 with FAQPage JSON-LD) */}
      {some(faqs) && (
        <section className="guide-section" aria-labelledby="venue-faq-title">
          <h2 id="venue-faq-title">Frequently Asked Questions</h2>
          <div className="faq-list">
            {faqs.map((item) => (
              <article key={item.question} className="faq-card">
                <h3 className="faq-question">
                  <HelpCircleIcon size={17} className="faq-icon" />
                  <span>{item.question}</span>
                </h3>
                <p className="faq-answer">{item.answer}</p>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default ComprehensiveStadiumGuide;

/** @jest-environment jsdom */
import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import SunCompassField from '../SunCompassField';
import { ALL_UNIFIED_VENUES } from '../../data/unifiedVenues';
import { stadiumLocalToUTC } from '../../utils/stadiumTime';

function venueById(id: string) {
  const v = ALL_UNIFIED_VENUES.find((item) => item.id === id);
  if (!v) throw new Error(`Venue not found: ${id}`);
  return v;
}

describe('SunCompassField (NFL & MiLB)', () => {
  it('renders open NFL football field + sun compass + interactive game phases for Lambeau & Levis', () => {
    const lambeau = venueById('lambeau-field');
    const kickoff = stadiumLocalToUTC('2026-09-13', '12:00', lambeau.timezone);

    const { container } = render(
      <SunCompassField venue={lambeau} gameStart={kickoff} orientationMeasured={true} />,
    );

    expect(screen.getByText(/Field Axis & Sun Compass/i)).toBeInTheDocument();
    expect(container.textContent).toContain('West Sideline');
    expect(container.textContent).toContain('East Sideline');
    expect(container.textContent).toContain('50');

    // Interactive phase pills let fans scrub sun progression through the game.
    const halftimeBtn = screen.getByRole('button', { name: 'Halftime' });
    fireEvent.click(halftimeBtn);
    expect(halftimeBtn).toHaveAttribute('aria-pressed', 'true');

    // Also verifies Levi's Stadium (NW-SE axis -> SW / NE sidelines).
    const levis = venueById('levis-stadium');
    const levisKickoff = stadiumLocalToUTC('2026-09-13', '13:25', levis.timezone);
    const { container: levisContainer } = render(
      <SunCompassField venue={levis} gameStart={levisKickoff} orientationMeasured={true} />,
    );
    expect(levisContainer.textContent).toContain('Southwest Sideline');
    expect(levisContainer.textContent).toContain('Northeast Sideline');
  });

  it('renders translucent ETFE dome visual & glare callout for SoFi, U.S. Bank, and Allegiant', () => {
    for (const id of ['sofi-stadium-rams', 'us-bank-stadium', 'allegiant-stadium']) {
      const venue = venueById(id);
      const kickoff = stadiumLocalToUTC('2026-09-13', '13:25', venue.timezone);
      const { unmount } = render(
        <SunCompassField venue={venue} gameStart={kickoff} orientationMeasured={true} />,
      );
      expect(screen.getByText('Translucent ETFE Canopy')).toBeInTheDocument();
      expect(screen.getByText(/filtered light & glare/i)).toBeInTheDocument();
      unmount();
    }
  });

  it('renders opaque fixed dome visual for Ford Field & Caesars Superdome', () => {
    for (const id of ['ford-field', 'caesars-superdome']) {
      const venue = venueById(id);
      const kickoff = stadiumLocalToUTC('2026-09-13', '13:00', venue.timezone);
      const { unmount } = render(
        <SunCompassField venue={venue} gameStart={kickoff} orientationMeasured={false} />,
      );
      expect(screen.getByText('Opaque Fixed Dome')).toBeInTheDocument();
      expect(screen.getByText(/Fixed dome · every seat fully shaded/i)).toBeInTheDocument();
      unmount();
    }
  });

  it('renders honest pending-survey notice (no fake compass) for unmeasured Hub City Spartanburgers', () => {
    const hubCity = venueById('hub-city-spartanburgers');
    const firstPitch = stadiumLocalToUTC('2026-07-15', '13:05', hubCity.timezone);

    const { container } = render(
      <SunCompassField venue={hubCity} gameStart={firstPitch} orientationMeasured={false} />,
    );
    expect(screen.getByText('Orientation Pending Survey')).toBeInTheDocument();
    expect(screen.getByText(/omit the directional sun compass/i)).toBeInTheDocument();
    expect(container.querySelector('svg')).toBeNull();
  });

  it('renders measured MiLB baseball diamond & sun compass cleanly for Durham Bulls', () => {
    const durham = venueById('durham-bulls');
    const firstPitch = stadiumLocalToUTC('2026-07-15', '13:05', durham.timezone);

    const { container } = render(
      <SunCompassField venue={durham} gameStart={firstPitch} orientationMeasured={true} />,
    );
    expect(screen.getByText(/Ballpark Orientation & Sun Compass/i)).toBeInTheDocument();
    expect(container.textContent).toContain('HOME');
    expect(container.textContent).toContain('CF');
    expect(container.textContent).toContain('1B');
    expect(container.textContent).toContain('3B');
  });
});

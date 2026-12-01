/** @jest-environment jsdom */
import React from 'react';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import ShadeFinder, { type FinderPark } from '../ShadeFinder';
import { mlbApi, type MLBGame } from '../../../services/mlbApi';
import * as aggregator from '../../../data/stadium-data-aggregator';
import * as parkShadeMod from '../../../utils/parkShade';
import { yankeesSections } from '../../../data/sections/mlb/yankees';

const YANKEES_PARK: FinderPark = {
  id: 'yankees',
  name: 'Yankee Stadium',
  team: 'Yankees',
  timezone: 'America/New_York',
  latitude: 40.8296,
  longitude: -73.9262,
  orientation: 75,
  roof: 'open',
  precisionDeg: 2,
};

const makeGame = (overrides: Partial<MLBGame> = {}): MLBGame => ({
  gamePk: 852989,
  gameDate: '2027-07-15T17:05:00Z',
  status: { abstractGameState: 'Preview', statusCode: 'S', detailedState: 'Scheduled', startTimeTBD: false },
  teams: {
    away: { team: { id: 111, name: 'Boston Red Sox' } },
    home: { team: { id: 147, name: 'New York Yankees' } },
  },
  venue: { id: 3313, name: 'Yankee Stadium' },
  gameType: 'R',
  scheduledInnings: 9,
  ...overrides,
});

beforeEach(() => {
  jest.restoreAllMocks();
  window.history.replaceState(null, '', '/stadium/yankees');
  jest.spyOn(aggregator, 'getStadiumSections').mockResolvedValue(yankeesSections);
});

describe('ShadeFinder UX, Option A Blueprint Suite, error recovery, off-season, TBD, and interactive features', () => {
  it('shows the retry error banner when MLB schedule loading fails', async () => {
    jest.spyOn(mlbApi, 'getUpcomingHomeGames').mockRejectedValueOnce(new Error('network down'));
    render(<ShadeFinder parks={[YANKEES_PARK]} lockedStadiumId="yankees" />);

    expect(await screen.findByRole('alert')).toHaveTextContent(/Couldn't load the schedule/i);
    expect(screen.getByRole('button', { name: /Try again/i })).toBeInTheDocument();
  });

  it('shows an off-season summer preview banner when no upcoming MLB games exist', async () => {
    jest.spyOn(mlbApi, 'getUpcomingHomeGames').mockResolvedValue([]);
    render(<ShadeFinder parks={[YANKEES_PARK]} lockedStadiumId="yankees" />);

    expect(await screen.findByText(/No upcoming MLB games scheduled/i)).toBeInTheDocument();
    expect(screen.getByRole('group', { name: /Yankee Stadium seat map/i })).toBeInTheDocument();
    // Quick time presets should be visible in custom mode.
    expect(screen.getByRole('button', { name: '1:05 PM' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '4:05 PM' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '7:05 PM' })).toBeInTheDocument();
  });

  it('keeps the seat map interactive with 1:05/4:05/7:05 PM presets when a TBD game is picked', async () => {
    const timed = makeGame({ gamePk: 100 });
    const tbd = makeGame({
      gamePk: 200,
      gameDate: '2027-07-16T07:33:00Z',
      status: { abstractGameState: 'Preview', statusCode: 'S', detailedState: 'Scheduled', startTimeTBD: true },
    });
    jest.spyOn(mlbApi, 'getUpcomingHomeGames').mockResolvedValue([timed, tbd]);
    render(<ShadeFinder parks={[YANKEES_PARK]} lockedStadiumId="yankees" />);

    await screen.findByRole('group', { name: /Yankee Stadium seat map/i });
    const gameSelect = screen.getByLabelText('Game');
    fireEvent.change(gameSelect, { target: { value: '200' } });

    expect(await screen.findByText(/Preview a typical start time/i)).toBeInTheDocument();
    expect(screen.getByRole('group', { name: /Yankee Stadium seat map/i })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '7:05 PM' }));
    expect(screen.getByRole('button', { name: '7:05 PM' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('does not falsely say "Most of the park is in the sun" when shaded sections exist at low confidence', async () => {
    jest.spyOn(mlbApi, 'getUpcomingHomeGames').mockResolvedValue([makeGame()]);
    const real = parkShadeMod.parkGameShade;
    jest.spyOn(parkShadeMod, 'parkGameShade').mockImplementation((...args) => {
      const res = real(...args);
      return {
        ...res,
        profiled: false,
        sections: res.sections.map((s) => ({ ...s, confidence: 'low' as const })),
      };
    });

    render(<ShadeFinder parks={[YANKEES_PARK]} lockedStadiumId="yankees" />);
    expect(await screen.findByText(/sections show shade for this game/i)).toBeInTheDocument();
    expect(screen.queryByText(/Most of the park is in the sun/i)).toBeNull();
  });

  it('does not call history.replaceState on initial load, and preserves custom date/time on Share', async () => {
    const replaceSpy = jest.spyOn(window.history, 'replaceState');
    jest.spyOn(mlbApi, 'getUpcomingHomeGames').mockResolvedValue([]);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText: jest.fn().mockRejectedValue(new Error('denied')) },
    });

    render(<ShadeFinder parks={[YANKEES_PARK]} lockedStadiumId="yankees" />);
    await screen.findByRole('group', { name: /Yankee Stadium seat map/i });
    expect(replaceSpy).not.toHaveBeenCalled();

    // Pick a section via search form.
    fireEvent.change(screen.getByLabelText('Find your section'), { target: { value: '214A' } });
    fireEvent.click(screen.getByRole('button', { name: 'Find' }));

    await waitFor(() => expect(replaceSpy).toHaveBeenCalled());
    const lastUrl = String(replaceSpy.mock.calls[replaceSpy.mock.calls.length - 1][2]);
    expect(lastUrl).toMatch(/\/stadium\/yankees\?date=\d{4}-\d{2}-\d{2}&time=13%3A05&section=214A/);

    // Share button shows select-all fallback input when clipboard fails.
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Share this section' }));
    });
    const fallbackInput = await screen.findByLabelText('Shareable section link');
    expect((fallbackInput as HTMLInputElement).value).toContain('section=214A');
    expect((fallbackInput as HTMLInputElement).value).toContain('date=');
  });

  it('supports ArchitecturalBowlMap keyboard navigation, SpatialSectionGrid view toggle, live SectionCrossSection, clickable strip, zoom, rowSummary, filters, and 2-section comparison', async () => {
    jest.spyOn(mlbApi, 'getUpcomingHomeGames').mockResolvedValue([makeGame()]);
    const real = parkShadeMod.parkGameShade;
    jest.spyOn(parkShadeMod, 'parkGameShade').mockImplementation((...args) => {
      const res = real(...args);
      return {
        ...res,
        sections: res.sections.map((s) =>
          s.sectionId === '214A'
            ? { ...s, rowSummary: 'Rows 12–20 shaded all game · Rows 1–11 shade from ~4th inning.' }
            : s,
        ),
      };
    });

    render(<ShadeFinder parks={[YANKEES_PARK]} lockedStadiumId="yankees" />);
    const map = await screen.findByRole('group', { name: /Yankee Stadium seat map/i });
    // Field orientation labels present inside ArchitecturalBowlMap SVG.
    expect(map.textContent).toContain('HOME');
    expect(map.textContent).toContain('1B');
    expect(map.textContent).toContain('3B');
    expect(map.textContent).toContain('CF');

    // Zoom controls work inside ArchitecturalBowlMap.
    const zoomIn = screen.getByRole('button', { name: 'Zoom in seat map' });
    const resetZoom = screen.getByRole('button', { name: 'Reset seat map zoom' });
    expect(resetZoom).toBeDisabled();
    fireEvent.click(zoomIn);
    expect(resetZoom).not.toBeDisabled();
    fireEvent.click(resetZoom);
    expect(resetZoom).toBeDisabled();

    // Roving tabIndex on ArchitecturalBowlMap annular wedges: only 1 wedge is in Tab order; ArrowRight moves focus.
    const tabbableWedges = map.querySelectorAll('path[tabindex="0"]');
    expect(tabbableWedges).toHaveLength(1);
    const allRatedWedges = map.querySelectorAll('path[role="button"]');
    expect(allRatedWedges.length).toBeGreaterThan(10);
    const firstTabbable = tabbableWedges[0] as SVGPathElement;
    fireEvent.focus(firstTabbable);
    fireEvent.keyDown(firstTabbable, { key: 'ArrowRight' });
    const afterArrow = map.querySelectorAll('path[tabindex="0"]');
    expect(afterArrow).toHaveLength(1);
    expect(afterArrow[0]).not.toBe(firstTabbable);

    // Select Section 214A via keyboard Enter on its architectural SVG wedge.
    const wedge214A = screen.getByRole('button', { name: /^Section 214A,/ });
    fireEvent.keyDown(wedge214A, { key: 'Enter' });

    expect(await screen.findByText(/Rows 12–20 shaded all game/)).toBeInTheDocument();
    // Live 2D row cross-section renders inside the selected section card.
    expect(screen.getByRole('img', { name: /Cross-section of Section 214A/i })).toBeInTheDocument();

    // Clicking the 4th half-hour slot in the timeline strip updates the map time slider.
    const stripButtons = screen.getAllByRole('button', { name: /Show map at this time/i });
    expect(stripButtons).toHaveLength(7);
    fireEvent.click(stripButtons[3]);
    expect((screen.getByRole('slider') as HTMLInputElement).value).toBe('3');

    // Clickable inning stop in the Apple-Weather timeline scrubber also updates the slider.
    const inningStopButtons = screen.getAllByRole('button', { name: /^Jump to /i });
    expect(inningStopButtons).toHaveLength(7);
    fireEvent.click(inningStopButtons[5]);
    expect((screen.getByRole('slider') as HTMLInputElement).value).toBe('5');

    // View switcher toggles cleanly between Bowl Map and Spatial Section Grid while sharing deck state.
    const gridBtn = screen.getByRole('button', { name: 'Section Grid' });
    const mapBtn = screen.getByRole('button', { name: 'Bowl Map' });
    expect(mapBtn).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(gridBtn);
    expect(gridBtn).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByLabelText(/Yankee Stadium sections grouped by deck and field side/i)).toBeInTheDocument();
    fireEvent.click(mapBtn);
    expect(screen.getByRole('group', { name: /Yankee Stadium seat map/i })).toBeInTheDocument();

    // Pin 214A for comparison, then pick another section to compare side by side.
    fireEvent.click(screen.getByRole('button', { name: 'Compare section' }));
    fireEvent.change(screen.getByLabelText('Find your section'), { target: { value: '107' } });
    fireEvent.click(screen.getByRole('button', { name: 'Find' }));
    expect(await screen.findByText(/Comparing Section 214A vs Section 107/i)).toBeInTheDocument();

    // Filter pills filter the ranked section list.
    fireEvent.click(screen.getByRole('button', { name: '1B Side' }));
    expect(screen.getByRole('button', { name: '1B Side' })).toHaveAttribute('aria-pressed', 'true');
  });
});

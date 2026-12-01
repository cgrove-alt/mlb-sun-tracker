import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import Link from 'next/link';
import { UnifiedVenue, convertToLegacyStadium } from './data/unifiedVenues';
import { UnifiedGameSelector } from './components/UnifiedGameSelector';
import { WeatherDisplay } from './components/WeatherDisplay';
import { EmptyState } from './components/EmptyStates';
import { ErrorProvider } from './components/ErrorNotification';
import { FidelityNotice } from './components/FidelityNotice';
import { getStadiumDataFidelity, fidelityNote } from './data/stadiumDataFidelity';
import { VenueChangeSkeleton } from './components/SkeletonScreens';
import {
  AlertTriangleIcon,
  ArrowRightIcon,
  CheckIcon,
  MoonIcon,
  ShareIcon,
  SparklesIcon,
  SunIcon,
} from './components/Icons';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ShadeAnswer } from './components/ShadeAnswer';
import SunCompassField from './components/SunCompassField';
import { buildShareUrl } from './components/ShadeFinder/finderModel';

import { I18nProvider } from './i18n/i18nContext';
import { getSunPosition, getSunDescription, getCompassDirection, type SunPosition } from './utils/sunCalculations';
import { isFieldAxisMeasured } from './data/nflOrientationMeasurements';
import { MILB_FIELD_DIRECTIONS } from './data/milbOrientationMeasurements';
import { MLBGame } from './services/mlbApi';
import { NFLGame } from './services/nflApi';
import { MiLBGame } from './services/milbApi';
import { gameShade } from './utils/shadeSide';
import { nflGameShade } from './utils/nflSunSide';
import { buildFinderLink, readFinderLink } from './utils/finderLink';
import { formatStadiumLocal } from './utils/stadiumTime';
import { WeatherForecast, weatherApi } from './services/weatherApi';
import { OfflineIndicator } from './components/OfflineIndicator';
import { trackStadiumSelection, trackGameSelection } from './utils/analytics';

function UnifiedAppContent() {
  const [selectedVenue, setSelectedVenue] = useState<UnifiedVenue | null>(null);
  const [selectedGame, setSelectedGame] = useState<MLBGame | MiLBGame | NFLGame | null>(null);
  const [gameDateTime, setGameDateTime] = useState<Date | null>(null);
  const [, setStadiumGames] = useState<(MLBGame | MiLBGame | NFLGame)[]>([]);
  const [sunPosition, setSunPosition] = useState<SunPosition | null>(null);
  const [weatherForecast, setWeatherForecast] = useState<WeatherForecast | null>(null);
  const [loadingWeather, setLoadingWeather] = useState(false);
  const [weatherError, setWeatherError] = useState<string | null>(null);
  const [changingVenue, setChangingVenue] = useState(false);
  const [shareNote, setShareNote] = useState('');
  const [shareFallbackUrl, setShareFallbackUrl] = useState('');

  // Only update URL via history.replaceState after explicit user interaction.
  const userInteractedRef = useRef(false);

  // Convert unified venue to legacy stadium format for compatibility
  const legacyStadium = selectedVenue ? convertToLegacyStadium(selectedVenue) : null;
  // MLB ballparks have the game-by-game shade map on their own page. Minor
  // league parks and NFL stadiums have no seating map, so their answer is a side.
  const isMlb = selectedVenue?.league === 'MLB';
  const milbGame = useMemo(
    () => (selectedVenue?.league === 'MiLB' && gameDateTime ? gameShade(selectedVenue, gameDateTime) : undefined),
    [selectedVenue, gameDateTime],
  );
  // Undefined for a fixed roof, or a field whose direction we couldn't measure,
  // unless the sun is down: then the direction doesn't matter.
  const nflGame = useMemo(() => {
    if (selectedVenue?.league !== 'NFL' || !gameDateTime || selectedVenue.roof === 'fixed') return undefined;
    const game = nflGameShade(selectedVenue, gameDateTime);
    return game.side && !isFieldAxisMeasured(selectedVenue.id) ? undefined : game;
  }, [selectedVenue, gameDateTime]);

  const orientationMeasured = useMemo(() => {
    if (!selectedVenue) return true;
    if (selectedVenue.league === 'NFL') return isFieldAxisMeasured(selectedVenue.id);
    if (selectedVenue.league === 'MiLB') {
      const dir = MILB_FIELD_DIRECTIONS[selectedVenue.id];
      return Boolean(dir && dir.method !== 'unverified');
    }
    return true;
  }, [selectedVenue]);

  const roofStyle = useMemo<'opaque' | 'translucent' | undefined>(() => {
    if (!selectedVenue?.roofTranslucency) return undefined;
    if (
      selectedVenue.roofTranslucency === 'translucent' ||
      selectedVenue.roofTranslucency === 'translucent-open-sides'
    ) {
      return 'translucent';
    }
    return 'opaque';
  }, [selectedVenue]);

  // Open the park and time a link names
  useEffect(() => {
    const { venue, dateTime } = readFinderLink(window.location.search);
    if (venue) setSelectedVenue(venue);
    if (dateTime) setGameDateTime(dateTime);
  }, []);

  // Sync URL after explicit user interaction so NFL/MiLB game lookups are bookmarkable & shareable.
  useEffect(() => {
    if (!userInteractedRef.current || !selectedVenue) return;
    if (typeof window === 'undefined') return;
    const url = buildFinderLink('', selectedVenue.id, gameDateTime, selectedVenue.timezone);
    window.history.replaceState(window.history.state, '', url);
  }, [selectedVenue, gameDateTime]);

  // Load weather forecast
  const loadWeatherForecast = useCallback(async () => {
    if (!selectedVenue || !gameDateTime) {
      setWeatherForecast(null);
      setWeatherError(null);
      return;
    }

    setLoadingWeather(true);
    try {
      const forecast = await weatherApi.getForecast(
        selectedVenue.latitude,
        selectedVenue.longitude,
      );
      setWeatherForecast(forecast);
      setWeatherError(null);
    } catch (error) {
      console.error('Error loading weather:', error);
      setWeatherForecast(null);
      setWeatherError('Weather forecast unavailable — shade estimates assume clear skies.');
    } finally {
      setLoadingWeather(false);
    }
  }, [selectedVenue, gameDateTime]);

  // Handle venue change
  const handleVenueChange = useCallback((venue: UnifiedVenue | null) => {
    userInteractedRef.current = true;
    setChangingVenue(true);
    setSelectedVenue(venue);
    setShareNote('');
    setShareFallbackUrl('');

    if (venue) {
      trackStadiumSelection(venue.id);
    }

    // Clear game data when venue changes
    setSelectedGame(null);
    setGameDateTime(null);
    setSunPosition(null);
    setWeatherForecast(null);
    setWeatherError(null);

    setTimeout(() => setChangingVenue(false), 200);
  }, []);

  // Handle game/time selection
  const handleGameSelect = useCallback((game: MLBGame | MiLBGame | NFLGame | null, dateTime: Date | null) => {
    userInteractedRef.current = true;
    setSelectedGame(game);
    setGameDateTime(dateTime);
    setShareNote('');
    setShareFallbackUrl('');

    if (game && selectedVenue) {
      trackGameSelection(selectedVenue.name, new Date(game.gameDate).toISOString());
    }
  }, [selectedVenue]);

  // Work out the sun's position when the venue or time changes
  useEffect(() => {
    if (!selectedVenue || !gameDateTime) {
      setSunPosition(null);
      return;
    }
    const position = getSunPosition(gameDateTime, selectedVenue.latitude, selectedVenue.longitude);
    setSunPosition(position);
  }, [selectedVenue, gameDateTime]);

  // Load weather forecast when venue AND game time are selected
  useEffect(() => {
    if (selectedVenue && gameDateTime) {
      const timeoutId = setTimeout(() => {
        loadWeatherForecast();
      }, 600);

      return () => clearTimeout(timeoutId);
    }
    setWeatherForecast(null);
    setWeatherError(null);
    return undefined;
  }, [selectedVenue, gameDateTime, loadWeatherForecast]);

  const handleShare = async () => {
    if (!selectedVenue || !gameDateTime) return;
    const url = buildFinderLink(window.location.origin, selectedVenue.id, gameDateTime, selectedVenue.timezone);
    try {
      await navigator.clipboard.writeText(url);
      setShareNote('Link copied!');
      setShareFallbackUrl('');
    } catch {
      setShareNote('Copy this link:');
      setShareFallbackUrl(url);
    }
  };

  const mlbShadeMapHref = useMemo(() => {
    if (!selectedVenue || !isMlb) return '';
    const gamePk = selectedGame && 'gamePk' in selectedGame ? Number(selectedGame.gamePk) : undefined;
    const validGamePk = gamePk && Number.isInteger(gamePk) && gamePk > 0 ? gamePk : undefined;
    const custom = !validGamePk && gameDateTime
      ? {
          date: formatStadiumLocal(gameDateTime, selectedVenue.timezone, 'yyyy-MM-dd'),
          time: formatStadiumLocal(gameDateTime, selectedVenue.timezone, 'HH:mm'),
        }
      : undefined;
    return buildShareUrl('', selectedVenue.id, validGamePk, undefined, custom);
  }, [selectedVenue, isMlb, selectedGame, gameDateTime]);

  return (
    <div className="unified-finder-shell w-full">
      <OfflineIndicator />

      <div className="w-full">
        <div className="sun-tracker-container space-y-5">
          {changingVenue && (
            <VenueChangeSkeleton venueName={selectedVenue?.name} />
          )}

          {weatherError && (
            <div
              role="alert"
              className="flex items-center gap-2.5 px-4 py-3 rounded-[10px] border border-amber-200 border-l-4 border-l-sun-700 bg-sun-50 text-amber-900 text-sm leading-snug"
            >
              <AlertTriangleIcon size={18} className="shrink-0 text-sun-700" />
              <span>{weatherError}</span>
            </div>
          )}

          <UnifiedGameSelector
            selectedVenue={selectedVenue}
            selectedGame={selectedGame}
            onGameSelect={handleGameSelect}
            onVenueChange={handleVenueChange}
            onGamesLoaded={setStadiumGames}
          />

          {/* Honest disclosure for MLB parks whose seating data is templated. */}
          {selectedVenue?.league === 'MLB' && (
            <FidelityNotice note={fidelityNote(getStadiumDataFidelity(selectedVenue.id))} />
          )}

          {!selectedVenue && (
            <EmptyState
              type="no-stadium"
              action={
                <p className="text-sm text-ink-600 m-0">
                  Choose from MLB, MiLB and NFL venues to see where the sun and shade will be
                </p>
              }
            />
          )}

          {selectedVenue && !gameDateTime && (
            <EmptyState
              type="no-game"
              league={selectedVenue.league}
              action={
                <div className="text-center">
                  <p className="text-sm text-ink-600 m-0 mb-3.5">
                    If your game isn&apos;t listed or its time is TBD, set a date and time
                  </p>
                  <Link
                    href={`/stadium/${selectedVenue.id}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-900 underline underline-offset-2"
                  >
                    <span>View {selectedVenue.name} Shade Guide</span>
                    <ArrowRightIcon size={15} />
                  </Link>
                </div>
              }
            />
          )}

          {selectedVenue && gameDateTime && (
            <div className="results space-y-5" id="results">
              {isMlb && (
                <section className="rounded-[14px] border border-brand-200 bg-brand-50 p-5 shadow-xs">
                  <h3 className="font-display text-lg font-bold text-brand-900 mt-0 mb-2">
                    Every section&apos;s shade for this game
                  </h3>
                  <p className="text-sm text-brand-800 m-0 mb-3 leading-relaxed">
                    <Link
                      href={mlbShadeMapHref}
                      className="font-bold text-brand-700 hover:text-brand-900 underline underline-offset-2"
                    >
                      See the {selectedVenue.name} shade map
                    </Link>{' '}
                    — sun or shade for every section, inning by inning.
                  </p>
                </section>
              )}

              {milbGame && <ShadeAnswer venue={selectedVenue} milbGame={milbGame} />}
              {selectedVenue.league === 'NFL' && <ShadeAnswer venue={selectedVenue} nflGame={nflGame} />}

              {(selectedVenue.league === 'NFL' || selectedVenue.league === 'MiLB') && (
                <SunCompassField
                  venue={selectedVenue}
                  gameStart={gameDateTime}
                  orientationMeasured={orientationMeasured}
                  nflShade={selectedVenue.league === 'NFL' ? nflGame : undefined}
                  milbShade={selectedVenue.league === 'MiLB' ? milbGame : undefined}
                  roofStyle={roofStyle}
                />
              )}

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 text-sm font-semibold text-brand-700 bg-white border border-brand-700 rounded-[10px] hover:bg-brand-50 transition-colors cursor-pointer"
                >
                  {shareNote === 'Link copied!' ? <CheckIcon size={16} /> : <ShareIcon size={16} />}
                  <span>Share this game lookup</span>
                </button>
                {shareNote && (
                  <span role="status" className="text-sm font-semibold text-emerald-800">
                    {shareNote}
                  </span>
                )}
              </div>

              {shareFallbackUrl && (
                <input
                  type="text"
                  readOnly
                  value={shareFallbackUrl}
                  aria-label="Shareable game lookup link"
                  onFocus={(e) => e.currentTarget.select()}
                  className="w-full min-h-[42px] px-3 py-2 text-sm text-ink-900 bg-paper-soft border border-slate-300 rounded-[10px] font-mono"
                />
              )}

              <div className="weather-info-section space-y-5">
                {sunPosition && (
                  <div className="sun-info rounded-[14px] border border-slate-200 bg-white p-5 shadow-card">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                      <h3 className="font-display text-base font-bold text-brand-900 m-0 flex items-center gap-2">
                        <span>Sun Information</span>
                        {selectedVenue?.roofHeight && (
                          <span
                            className="enhanced-indicator inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-brand-100 text-brand-900"
                            title="Using enhanced shadow calculations with venue geometry"
                          >
                            <SparklesIcon size={12} />
                            <span>Enhanced</span>
                          </span>
                        )}
                      </h3>
                    </div>
                    <div className="flex items-center gap-3.5">
                      {sunPosition.altitudeDegrees > 0 ? (
                        <>
                          <span className="inline-flex items-center justify-center w-10 h-10 rounded-[10px] bg-sun-50 text-sun-700 shrink-0">
                            <SunIcon size={22} />
                          </span>
                          <div className="sun-details flex flex-col gap-0.5">
                            <span className="sun-status text-base font-semibold text-ink-900">
                              {getSunDescription(sunPosition)}
                            </span>
                            <span className="sun-position w-fit">
                              {sunPosition.altitudeDegrees.toFixed(1)}° · {getCompassDirection(sunPosition.azimuthDegrees)}
                            </span>
                          </div>
                        </>
                      ) : (
                        <>
                          <span className="inline-flex items-center justify-center w-10 h-10 rounded-[10px] bg-brand-50 text-brand-700 shrink-0">
                            <MoonIcon size={22} />
                          </span>
                          <div className="sun-details flex flex-col gap-0.5">
                            <span className="sun-status text-base font-semibold text-ink-900">
                              Night Game
                            </span>
                            <span className="sun-position w-fit">Sun below horizon</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}

                {weatherForecast && (
                  <WeatherDisplay
                    key={`weather-${gameDateTime?.toISOString() || 'no-game'}`}
                    weather={weatherForecast}
                    gameTime={gameDateTime}
                    loading={loadingWeather}
                    stadium={legacyStadium!}
                    league={selectedVenue.league}
                  />
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function UnifiedApp() {
  return (
    <ErrorBoundary>
      <I18nProvider>
        <ErrorProvider>
          <UnifiedAppContent />
        </ErrorProvider>
      </I18nProvider>
    </ErrorBoundary>
  );
}

export default UnifiedApp;

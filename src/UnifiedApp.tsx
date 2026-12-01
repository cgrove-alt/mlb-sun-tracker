import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import Link from 'next/link';
import './App.css';
import { UnifiedVenue, convertToLegacyStadium } from './data/unifiedVenues';
import { UnifiedGameSelector } from './components/UnifiedGameSelector';
import { WeatherDisplay } from './components/WeatherDisplay';
import { EmptyState } from './components/EmptyStates';
import { ErrorProvider } from './components/ErrorNotification';
import { FidelityNotice } from './components/FidelityNotice';
import { getStadiumDataFidelity, fidelityNote } from './data/stadiumDataFidelity';
import { VenueChangeSkeleton } from './components/SkeletonScreens';
import { SunIcon, MoonIcon } from './components/Icons';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ShadeAnswer } from './components/ShadeAnswer';
import { buildShareUrl } from './components/ShadeFinder/finderModel';

import { I18nProvider } from './i18n/i18nContext';
import { getSunPosition, getSunDescription, getCompassDirection, type SunPosition } from './utils/sunCalculations';
import { isFieldAxisMeasured } from './data/nflOrientationMeasurements';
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
        selectedVenue.longitude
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
    <div className="App">
      <OfflineIndicator />

      <div className="App-main">
        <div className="sun-tracker-container">
          {changingVenue && (
            <VenueChangeSkeleton venueName={selectedVenue?.name} />
          )}

          {weatherError && (
            <div
              role="alert"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '16px',
                padding: '12px 14px',
                border: '1px solid #f5c26b',
                borderLeft: '4px solid #b45309',
                borderRadius: '8px',
                background: '#fff8ec',
                color: '#7a4a06',
                fontSize: '0.9rem',
                lineHeight: 1.4,
              }}
            >
              <span aria-hidden="true">⚠️</span>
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
                <p style={{ fontSize: '0.9rem', color: '#4b5563', margin: 0 }}>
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
                <div style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: '0.9rem', color: '#4b5563', margin: '0 0 1rem 0' }}>
                    If your game isn&apos;t listed or its time is TBD, set a date and time
                  </p>
                  <Link
                    href={`/stadium/${selectedVenue.id}`}
                    style={{
                      color: '#0c447c',
                      textDecoration: 'underline',
                      fontWeight: 600,
                      fontSize: '0.95rem',
                    }}
                  >
                    View {selectedVenue.name} Shade Guide →
                  </Link>
                </div>
              }
            />
          )}

          {selectedVenue && gameDateTime && (
            <div className="results" id="results">
              {isMlb && (
                <section
                  style={{
                    margin: '0.5rem 0',
                    padding: '1rem 1.25rem',
                    border: '1px solid #b5d4f4',
                    borderRadius: '10px',
                    background: '#e6f1fb',
                    color: '#0c447c',
                  }}
                >
                  <h2 style={{ marginTop: 0, fontSize: '1.2rem', color: '#0c447c' }}>
                    Every section&apos;s shade for this game
                  </h2>
                  <p style={{ marginBottom: 0, color: '#0c447c' }}>
                    <Link href={mlbShadeMapHref} style={{ color: '#0c447c', fontWeight: 700, textDecoration: 'underline' }}>
                      See the {selectedVenue.name} shade map
                    </Link>{' '}
                    — sun or shade for every section, inning by inning.
                  </p>
                </section>
              )}

              {milbGame && <ShadeAnswer venue={selectedVenue} milbGame={milbGame} />}
              {selectedVenue.league === 'NFL' && <ShadeAnswer venue={selectedVenue} nflGame={nflGame} />}

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                <button
                  type="button"
                  onClick={handleShare}
                  style={{
                    minHeight: '44px',
                    padding: '8px 16px',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    color: '#0c447c',
                    background: '#ffffff',
                    border: '1px solid #0c447c',
                    borderRadius: '8px',
                    cursor: 'pointer',
                  }}
                >
                  Share this game lookup
                </button>
                {shareNote && (
                  <span role="status" style={{ fontSize: '0.875rem', fontWeight: 600, color: '#15803d' }}>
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
                  style={{
                    width: '100%',
                    minHeight: '40px',
                    padding: '6px 10px',
                    fontSize: '0.875rem',
                    color: '#111827',
                    background: '#f9fafb',
                    border: '1px solid #9ca3af',
                    borderRadius: '6px',
                  }}
                />
              )}

              <div className="weather-info-section">
                {sunPosition && (
                  <div className="sun-info">
                    <h2 style={{ marginTop: 0, fontSize: '1.2rem' }}>
                      Sun Information
                      {selectedVenue?.roofHeight && (
                        <span className="enhanced-indicator" title="Using enhanced shadow calculations with venue geometry">
                          ✨ Enhanced
                        </span>
                      )}
                    </h2>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      {sunPosition.altitudeDegrees > 0 ? (
                        <>
                          <SunIcon size={24} />
                          <div className="sun-details">
                            <span className="sun-status" style={{ fontWeight: 600, color: '#111827' }}>
                              {getSunDescription(sunPosition)}
                            </span>
                            <span className="sun-position">
                              {sunPosition.altitudeDegrees.toFixed(1)}° · {getCompassDirection(sunPosition.azimuthDegrees)}
                            </span>
                          </div>
                        </>
                      ) : (
                        <>
                          <MoonIcon size={24} />
                          <div className="sun-details">
                            <span className="sun-status" style={{ fontWeight: 600, color: '#111827' }}>
                              Night Game
                            </span>
                            <span className="sun-position">Sun below horizon</span>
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

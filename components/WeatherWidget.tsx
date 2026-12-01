'use client';

import { useState, useEffect } from 'react';
import { WeatherData, WeatherForecast } from '../src/services/weatherApi';
import {
  AlertTriangleIcon,
  CloudIcon,
  CloudSunIcon,
  RainIcon,
  SunIcon,
} from '../src/components/Icons';

interface WeatherWidgetProps {
  latitude: number;
  longitude: number;
  stadiumName: string;
  gameTime?: Date;
  onWeatherLoad?: (weather: WeatherData) => void;
}

function renderConditionIcon(condition: string, size: number) {
  switch (condition) {
    case 'Clear':
      return <SunIcon size={size} />;
    case 'Clouds':
    case 'Mist':
    case 'Fog':
      return <CloudIcon size={size} />;
    case 'Rain':
    case 'Drizzle':
    case 'Thunderstorm':
    case 'Snow':
      return <RainIcon size={size} />;
    default:
      return <CloudSunIcon size={size} />;
  }
}

export default function WeatherWidget({
  latitude,
  longitude,
  stadiumName,
  gameTime,
  onWeatherLoad,
}: WeatherWidgetProps) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<WeatherForecast | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showHourly, setShowHourly] = useState(false);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`/api/weather/${encodeURIComponent(stadiumName)}?lat=${latitude}&lng=${longitude}`);

        if (!response.ok) {
          throw new Error('Failed to fetch weather data');
        }

        const data = await response.json();
        setForecast(data);

        const weatherForTime = gameTime ? getWeatherForGameTime(data, gameTime) : data.current;

        setWeather(weatherForTime);

        if (onWeatherLoad) {
          onWeatherLoad(weatherForTime);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load weather');
        console.error('Weather fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();

    const interval = setInterval(fetchWeather, 10 * 60 * 1000);

    return () => clearInterval(interval);
  }, [latitude, longitude, stadiumName, gameTime]);

  const getWeatherForGameTime = (forecastData: WeatherForecast, targetTime: Date): WeatherData => {
    const gameHour = targetTime.getTime();
    let closest = forecastData.current;
    let minDiff = Infinity;

    forecastData.hourly.forEach((hour) => {
      const hourTime = new Date(hour.time).getTime();
      const diff = Math.abs(hourTime - gameHour);
      if (diff < minDiff) {
        minDiff = diff;
        closest = hour.weather;
      }
    });

    return closest;
  };

  const getUVIndexLevel = (uvIndex: number): { level: string; color: string; recommendation: string } => {
    if (uvIndex >= 11) {
      return {
        level: 'Extreme',
        color: '#9f1239',
        recommendation: 'Avoid sun exposure. Maximum protection required.',
      };
    }
    if (uvIndex >= 8) {
      return {
        level: 'Very High',
        color: '#991b1b',
        recommendation: 'Extra protection needed. Seek shade during midday.',
      };
    }
    if (uvIndex >= 6) {
      return {
        level: 'High',
        color: '#b45309',
        recommendation: 'Protection required. Use sunscreen SPF 30+.',
      };
    }
    if (uvIndex >= 3) {
      return {
        level: 'Moderate',
        color: '#854d0e',
        recommendation: 'Consider protection for extended exposure.',
      };
    }
    return {
      level: 'Low',
      color: '#14532d',
      recommendation: 'Minimal protection needed.',
    };
  };

  const getCloudCoverImpact = (cloudCover: number): { impact: string; color: string } => {
    if (cloudCover >= 80) {
      return { impact: 'Overcast - Minimal sun', color: '#cbd5e1' };
    }
    if (cloudCover >= 60) {
      return { impact: 'Mostly cloudy - Reduced sun', color: '#e2e8f0' };
    }
    if (cloudCover >= 40) {
      return { impact: 'Partly cloudy - Intermittent shade', color: '#bae6fd' };
    }
    if (cloudCover >= 20) {
      return { impact: 'Mostly sunny - Some clouds', color: '#fde68a' };
    }
    return { impact: 'Clear skies - Full sun', color: '#fcd34d' };
  };

  if (loading) {
    return (
      <div className="weather-widget loading">
        <div className="spinner" />
        <span>Loading weather...</span>
      </div>
    );
  }

  if (error || !weather) {
    return (
      <div className="weather-widget error">
        <span className="error-icon" aria-hidden="true">
          <AlertTriangleIcon size={18} />
        </span>
        <span>Weather data unavailable</span>
      </div>
    );
  }

  const uvInfo = getUVIndexLevel(weather.uvIndex);
  const cloudInfo = getCloudCoverImpact(weather.cloudCover);

  return (
    <div className="weather-widget">
      <div className="weather-header">
        <h3 className="weather-title">
          <span className="title-icon">{renderConditionIcon(weather.conditions[0]?.main || 'Clear', 20)}</span>
          <span>Current Conditions</span>
        </h3>
        {gameTime && (
          <span className="game-time-note">
            For game at {gameTime.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
          </span>
        )}
      </div>

      <div className="weather-main">
        <div className="temperature-display">
          <span className="temp-value">{Math.round(weather.temperature)}°F</span>
          <span className="feels-like">Feels like {Math.round(weather.feelsLike)}°F</span>
        </div>

        <div className="weather-details">
          <div className="detail-item">
            <span className="detail-label">Conditions</span>
            <span className="detail-value">{weather.conditions[0]?.description || 'Clear'}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Cloud Cover</span>
            <span className="detail-value" style={{ color: cloudInfo.color }}>
              {weather.cloudCover}% - {cloudInfo.impact}
            </span>
          </div>

          <div className="detail-item">
            <span className="detail-label">UV Index</span>
            <span className="detail-value uv-index" style={{ backgroundColor: uvInfo.color }}>
              {weather.uvIndex} ({uvInfo.level})
            </span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Wind</span>
            <span className="detail-value">{Math.round(weather.windSpeed)} mph</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Humidity</span>
            <span className="detail-value">{weather.humidity}%</span>
          </div>

          {weather.precipitationProbability !== undefined && weather.precipitationProbability > 0 && (
            <div className="detail-item precipitation">
              <span className="detail-label">Rain Chance</span>
              <span className="detail-value">{weather.precipitationProbability}%</span>
            </div>
          )}
        </div>
      </div>

      <div className="weather-recommendations">
        <h4>Sun Protection Tips</h4>
        <ul>
          <li className="uv-recommendation">{uvInfo.recommendation}</li>
          {weather.cloudCover < 50 && (
            <li>Consider seats with roof coverage or shade structures</li>
          )}
          {weather.temperature > 85 && (
            <li>Stay hydrated and take breaks in shaded concourses</li>
          )}
          {weather.windSpeed > 15 && (
            <li>Secure loose items - windy conditions expected</li>
          )}
        </ul>
      </div>

      {forecast && (
        <button
          type="button"
          className="hourly-toggle"
          onClick={() => setShowHourly(!showHourly)}
          aria-expanded={showHourly}
        >
          {showHourly ? 'Hide' : 'Show'} Hourly Forecast
        </button>
      )}

      {showHourly && forecast && (
        <div className="hourly-forecast">
          <h4>Next 12 Hours</h4>
          <div className="hourly-scroll">
            {forecast.hourly.slice(0, 12).map((hour, index) => {
              const time = new Date(hour.time);
              return (
                <div key={index} className="hourly-item">
                  <span className="hour-time">
                    {time.toLocaleTimeString([], { hour: 'numeric' })}
                  </span>
                  <span className="hour-icon">
                    {renderConditionIcon(hour.weather.conditions[0]?.main || 'Clear', 20)}
                  </span>
                  <span className="hour-temp">
                    {Math.round(hour.weather.temperature)}°
                  </span>
                  <span className="hour-cloud">
                    <CloudIcon size={12} />
                    <span>{hour.weather.cloudCover}%</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <style jsx>{`
        .weather-widget {
          background:
            radial-gradient(ellipse 68% 85% at 88% -8%, rgba(245, 158, 11, 0.2), transparent 62%),
            linear-gradient(135deg, #0b1f3a 0%, #102f57 52%, #15437d 100%);
          border-radius: 16px;
          padding: 1.5rem;
          color: #ffffff;
          box-shadow: 0 8px 24px -4px rgba(11, 31, 58, 0.16), 0 2px 6px rgba(11, 31, 58, 0.08);
          margin: 1rem 0;
        }

        .weather-widget.loading,
        .weather-widget.error {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.55rem;
          min-height: 100px;
        }

        .spinner {
          width: 22px;
          height: 22px;
          border: 2.5px solid rgba(255, 255, 255, 0.28);
          border-top-color: #ffffff;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .weather-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1.25rem;
        }

        .weather-title {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-family-display);
          font-size: 1.1875rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          margin: 0;
        }

        .title-icon {
          display: inline-flex;
          color: #f59e0b;
        }

        .game-time-note {
          font-size: 0.84375rem;
          font-variant-numeric: tabular-nums;
          color: #cbd5e1;
        }

        .weather-main {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 1.75rem;
          margin-bottom: 1.25rem;
        }

        .temperature-display {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 0.75rem 1.25rem;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 12px;
        }

        .temp-value {
          font-family: var(--font-family-display);
          font-size: 2.75rem;
          font-weight: 800;
          font-variant-numeric: tabular-nums;
          letter-spacing: -0.03em;
          line-height: 1;
        }

        .feels-like {
          font-size: 0.84375rem;
          font-variant-numeric: tabular-nums;
          color: #cbd5e1;
          margin-top: 0.45rem;
        }

        .weather-details {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
          gap: 0.85rem;
        }

        .detail-item {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }

        .detail-label {
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #cbd5e1;
        }

        .detail-value {
          font-size: 0.9375rem;
          font-variant-numeric: tabular-nums;
          font-weight: 600;
        }

        .uv-index {
          display: inline-block;
          width: fit-content;
          padding: 0.2rem 0.55rem;
          border-radius: 6px;
          font-size: 0.84375rem;
          color: #ffffff;
        }

        .weather-recommendations {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 10px;
          padding: 1rem;
          margin-top: 1rem;
        }

        .weather-recommendations h4 {
          font-family: var(--font-family-display);
          margin: 0 0 0.65rem;
          font-size: 0.96875rem;
          font-weight: 700;
        }

        .weather-recommendations ul {
          margin: 0;
          padding-left: 1.25rem;
          list-style: disc;
        }

        .weather-recommendations li {
          margin-bottom: 0.4rem;
          font-size: 0.875rem;
          color: #f8fafc;
          line-height: 1.5;
        }

        .hourly-toggle {
          width: 100%;
          min-height: 44px;
          background: rgba(255, 255, 255, 0.14);
          border: 1px solid rgba(255, 255, 255, 0.22);
          color: #ffffff;
          padding: 0.65rem 1rem;
          border-radius: 10px;
          cursor: pointer;
          font-size: 0.9375rem;
          font-weight: 600;
          margin-top: 1rem;
          transition: background 0.15s ease;
        }

        .hourly-toggle:hover {
          background: rgba(255, 255, 255, 0.22);
        }

        .hourly-forecast {
          margin-top: 1rem;
        }

        .hourly-forecast h4 {
          font-family: var(--font-family-display);
          margin: 0 0 0.75rem;
          font-size: 0.96875rem;
        }

        .hourly-scroll {
          display: flex;
          gap: 0.75rem;
          overflow-x: auto;
          padding-bottom: 0.5rem;
        }

        .hourly-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.4rem;
          min-width: 72px;
          padding: 0.6rem 0.5rem;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 10px;
        }

        .hour-time {
          font-size: 0.8125rem;
          font-variant-numeric: tabular-nums;
          color: #cbd5e1;
        }

        .hour-icon {
          display: inline-flex;
          color: #f59e0b;
        }

        .hour-temp {
          font-weight: 700;
          font-variant-numeric: tabular-nums;
        }

        .hour-cloud {
          display: inline-flex;
          align-items: center;
          gap: 0.2rem;
          font-size: 0.75rem;
          font-variant-numeric: tabular-nums;
          color: #cbd5e1;
        }

        @media (max-width: 640px) {
          .weather-main {
            grid-template-columns: 1fr;
            gap: 1rem;
          }

          .temperature-display {
            flex-direction: row;
            justify-content: space-around;
          }

          .weather-details {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </div>
  );
}

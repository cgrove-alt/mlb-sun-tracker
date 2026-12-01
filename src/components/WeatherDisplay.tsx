import React from 'react';
import { WeatherForecast, weatherApi } from '../services/weatherApi';
import { Stadium } from '../data/stadiums';
import { formatGameTimeInStadiumTZ, formatInTimeZone } from '../utils/dateTimeUtils';
import { useTranslation } from '../i18n/i18nContext';
import { AttributionNotice } from './AttributionNotice';
import {
  BaseballIcon,
  CloudIcon,
  CloudSunIcon,
  DropletIcon,
  FootballIcon,
  RainIcon,
  SunIcon,
  ThermometerIcon,
  WindIcon,
} from './Icons';
import './WeatherDisplay.css';

interface WeatherDisplayProps {
  weather: WeatherForecast | null;
  gameTime?: Date;
  loading?: boolean;
  stadium?: Stadium | null;
  league?: string;
}

function renderConditionIcon(condition: string, size: number): React.ReactNode {
  switch (condition) {
    case 'Clear':
      return <SunIcon size={size} className="wx-icon-sun" />;
    case 'Clouds':
    case 'Fog':
    case 'Mist':
      return <CloudIcon size={size} className="wx-icon-cloud" />;
    case 'Rain':
    case 'Drizzle':
    case 'Thunderstorm':
    case 'Snow':
      return <RainIcon size={size} className="wx-icon-rain" />;
    default:
      return <CloudSunIcon size={size} className="wx-icon-partly" />;
  }
}

export const WeatherDisplay: React.FC<WeatherDisplayProps> = ({
  weather,
  gameTime,
  loading = false,
  stadium = null,
  league,
}) => {
  const { t } = useTranslation();

  if (loading) {
    return (
      <div className="weather-display loading">
        <div className="weather-header">
          <h3>Weather Forecast</h3>
        </div>
        <div className="loading-content">
          <div className="loading-spinner" />
          <p>Loading weather data...</p>
        </div>
      </div>
    );
  }

  if (!weather) {
    return null;
  }

  const relevantWeather = weatherApi.getWeatherForTime(weather, gameTime || undefined);
  const weatherImpact = weatherApi.getWeatherImpactOnSun(relevantWeather);
  const isForecastAvailable = relevantWeather.isForecastAvailable !== false;

  const daysUntilGame = gameTime ? Math.ceil((gameTime.getTime() - Date.now()) / (1000 * 60 * 60 * 24)) : 0;

  const getWindDirection = (degrees: number): string => {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    return directions[Math.round(degrees / 22.5) % 16];
  };

  const getUVIndexLevel = (uvIndex: number): { level: string; color: string } => {
    if (uvIndex <= 2) return { level: 'Low', color: '#15803d' };
    if (uvIndex <= 5) return { level: 'Moderate', color: '#b45309' };
    if (uvIndex <= 7) return { level: 'High', color: '#c2410c' };
    if (uvIndex <= 10) return { level: 'Very High', color: '#7e22ce' };
    return { level: 'Extreme', color: '#be123c' };
  };

  const uvLevel = getUVIndexLevel(relevantWeather.uvIndex);
  const isNfl = league === 'NFL';

  if (!isForecastAvailable) {
    const isPast = gameTime ? gameTime.getTime() < Date.now() : false;
    return (
      <div className="weather-display unavailable">
        <div className="weather-header">
          <h3>{t('weather.forecast')}</h3>
        </div>
        <div className="weather-unavailable">
          <span className="unavailable-icon" aria-hidden="true">
            <CloudSunIcon size={36} />
          </span>
          <div className="unavailable-content">
            <strong>Weather Forecast Unavailable</strong>
            <p>
              {isPast
                ? 'Live weather forecasts are only available for upcoming games within the next 7 days.'
                : `This game is ${daysUntilGame} days away. Weather forecasts are only available up to 7 days in advance.`}
            </p>
            <p className="unavailable-note">Sun position calculations are still accurate and based on astronomical data.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="weather-display">
      <div className="weather-header">
        <h3>{t('weather.forecast')}</h3>
        {gameTime && (
          <span className="forecast-time">
            For game time: {stadium ? formatGameTimeInStadiumTZ(gameTime, stadium.timezone, true) : gameTime.toLocaleString()}
          </span>
        )}
      </div>

      <div className="weather-main">
        <div className="weather-primary">
          <div className="weather-icon">
            {renderConditionIcon(relevantWeather.conditions[0].main, 44)}
          </div>
          <div className="weather-temp">
            <span className="temp-value">{Math.round(relevantWeather.temperature)}°F</span>
            <span className="feels-like">Feels like {Math.round(relevantWeather.feelsLike)}°F</span>
          </div>
          <div className="weather-desc">
            <p>{relevantWeather.conditions[0].description}</p>
          </div>
        </div>

        <div className="weather-details">
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-icon"><DropletIcon size={18} /></span>
              <span className="detail-label">Humidity</span>
              <span className="detail-value">{relevantWeather.humidity}%</span>
            </div>

            <div className="detail-item">
              <span className="detail-icon"><WindIcon size={18} /></span>
              <span className="detail-label">Wind</span>
              <span className="detail-value">
                {Math.round(relevantWeather.windSpeed)} mph {getWindDirection(relevantWeather.windDirection)}
              </span>
            </div>

            <div className="detail-item">
              <span className="detail-icon"><CloudIcon size={18} /></span>
              <span className="detail-label">Cloud Cover</span>
              <span className="detail-value">{relevantWeather.cloudCover}%</span>
            </div>

            <div className="detail-item">
              <span className="detail-icon"><ThermometerIcon size={18} /></span>
              <span className="detail-label">Pressure</span>
              <span className="detail-value">{Math.round(relevantWeather.pressure)} hPa</span>
            </div>

            {relevantWeather.uvIndex > 0 && (
              <div className="detail-item">
                <span className="detail-icon wx-icon-sun"><SunIcon size={18} /></span>
                <span className="detail-label">UV Index</span>
                <span className="detail-value" style={{ color: uvLevel.color }}>
                  {relevantWeather.uvIndex} ({uvLevel.level})
                </span>
              </div>
            )}

            {relevantWeather.precipitationProbability && relevantWeather.precipitationProbability > 0 && (
              <div className="detail-item">
                <span className="detail-icon"><RainIcon size={18} /></span>
                <span className="detail-label">Rain Chance</span>
                <span className="detail-value">{relevantWeather.precipitationProbability}%</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="weather-impact">
        <div className={`impact-indicator ${weatherImpact.visibility}`}>
          <div className="impact-header">
            <span className="impact-icon">
              {weatherImpact.visibility === 'excellent' && <SunIcon size={18} />}
              {weatherImpact.visibility === 'good' && <CloudSunIcon size={18} />}
              {weatherImpact.visibility === 'poor' && <CloudIcon size={18} />}
              {weatherImpact.visibility === 'blocked' && <RainIcon size={18} />}
            </span>
            <span className="impact-title">
              Sun Visibility: {weatherImpact.visibility}
            </span>
          </div>
          <p className="impact-desc">{weatherImpact.recommendation}</p>

          {weatherImpact.sunExposureAdjustment < 1 && (
            <div className="exposure-adjustment">
              <div className="adjustment-bar">
                <div
                  className="adjustment-fill"
                  style={{ width: `${weatherImpact.sunExposureAdjustment * 100}%` }}
                />
              </div>
              <span className="adjustment-text">
                Sun exposure reduced to {Math.round(weatherImpact.sunExposureAdjustment * 100)}% due to weather
              </span>
            </div>
          )}
        </div>
      </div>

      {gameTime && weather.hourly.length > 0 && (
        <div className="hourly-forecast">
          <h4>Game Day Forecast</h4>
          <div className="hourly-grid">
            {(() => {
              const gameHour = gameTime.getTime();
              const startTime = gameHour - 2 * 60 * 60 * 1000;
              const endTime = gameHour + 5 * 60 * 60 * 1000;

              const relevantHours = weather.hourly.filter((hour) => {
                const hourTime = new Date(hour.time).getTime();
                return hourTime >= startTime && hourTime <= endTime;
              });

              return relevantHours.map((hour, index) => {
                const hourTime = new Date(hour.time);
                const hourWeather = hour.weather;
                const isGameHour = Math.abs(hourTime.getTime() - gameHour) < 30 * 60 * 1000;

                return (
                  <div key={index} className={`hourly-item ${isGameHour ? 'game-hour' : ''}`}>
                    <div className="hourly-time">
                      <span>
                        {stadium ? formatInTimeZone(hourTime, stadium.timezone, 'h a') : hourTime.toLocaleTimeString([], { hour: 'numeric' })}
                      </span>
                      {isGameHour && (
                        <span
                          className="game-indicator"
                          data-league={isNfl ? 'NFL' : 'baseball'}
                          aria-hidden="true"
                        >
                          {isNfl ? <FootballIcon size={13} /> : <BaseballIcon size={13} />}
                        </span>
                      )}
                    </div>
                    <div className="hourly-icon">
                      {renderConditionIcon(hourWeather.conditions[0].main, 22)}
                    </div>
                    <div className="hourly-temp">
                      {Math.round(hourWeather.temperature)}°
                    </div>
                    <div className="hourly-clouds">
                      <CloudIcon size={12} />
                      <span>{hourWeather.cloudCover}%</span>
                    </div>
                  </div>
                );
              });
            })()}
          </div>
        </div>
      )}

      <div className="weather-attribution">
        <AttributionNotice type="weather" compact={true} showIcon={false} />
      </div>
    </div>
  );
};

export default React.memo(WeatherDisplay);

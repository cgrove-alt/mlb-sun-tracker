import React from 'react';
import { render, screen } from '@testing-library/react';
import { WeatherDisplay } from '../WeatherDisplay';
import { WeatherApiService, WeatherData, WeatherForecast } from '../../services/weatherApi';
import { I18nProvider } from '../../i18n/i18nContext';

function makeWeather(overrides: Partial<WeatherData> = {}): WeatherData {
  return {
    temperature: 76,
    feelsLike: 78,
    humidity: 45,
    pressure: 1014,
    windSpeed: 9,
    windDirection: 180,
    cloudCover: 15,
    visibility: 10,
    uvIndex: 4,
    conditions: [{ id: 800, main: 'Clear', description: 'Clear sky', icon: '01d' }],
    precipitationProbability: 5,
    precipitationAmount: 0,
    ...overrides,
  };
}

function makeForecast(baseMs: number, hoursCount = 24, uvIndex = 4): WeatherForecast {
  const base = makeWeather({ uvIndex });
  const hourly = Array.from({ length: hoursCount }, (_, i) => ({
    time: new Date(baseMs + i * 3600 * 1000).toISOString(),
    weather: makeWeather({ uvIndex, temperature: 70 + i }),
  }));
  return {
    current: base,
    hourly,
    daily: [],
  };
}

const wrap = (ui: React.ReactElement) => render(<I18nProvider>{ui}</I18nProvider>);

describe('WeatherDisplay & WeatherApiService UTC handling', () => {
  it('hides forecast and explains unavailability for past dates outside hourly range', () => {
    const now = Date.now();
    const forecast = makeForecast(now, 24);
    const pastGame = new Date(now - 48 * 3600 * 1000);

    wrap(<WeatherDisplay weather={forecast} gameTime={pastGame} league="MLB" />);
    expect(screen.getByText(/Weather Forecast Unavailable/i)).toBeInTheDocument();
    expect(
      screen.getByText(/only available for upcoming games within the next 7 days/i)
    ).toBeInTheDocument();
  });

  it('hides forecast for games more than 7 days away', () => {
    const now = Date.now();
    const forecast = makeForecast(now, 24);
    const farFuture = new Date(now + 14 * 24 * 3600 * 1000);

    wrap(<WeatherDisplay weather={forecast} gameTime={farFuture} league="NFL" />);
    expect(screen.getByText(/Weather Forecast Unavailable/i)).toBeInTheDocument();
    expect(screen.getByText(/up to 7 days in advance/i)).toBeInTheDocument();
  });

  it('uses football SVG icon for NFL games and WCAG AA UV colors', () => {
    const now = Date.now();
    const forecast = makeForecast(now, 12, 4);
    const gameTime = new Date(now + 3 * 3600 * 1000);

    const { container } = wrap(
      <WeatherDisplay weather={forecast} gameTime={gameTime} league="NFL" />
    );

    const gameIndicator = container.querySelector('.game-indicator');
    expect(gameIndicator?.getAttribute('data-league')).toBe('NFL');
    expect(gameIndicator?.querySelector('svg')).not.toBeNull();
    expect(container.textContent).not.toContain('⚾');
    expect(container.textContent).not.toContain('🏈');

    const uvValue = screen.getByText(/4 \(Moderate\)/i);
    // jsdom serializes hex colors to rgb()
    expect(uvValue.getAttribute('style')).toContain('rgb(180, 83, 9)');
  });

  it('queries Open-Meteo with timezone=GMT and normalizes hourly timestamps to UTC Z', async () => {
    const fetchMock = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        current: {
          temperature_2m: 72,
          apparent_temperature: 73,
          relative_humidity_2m: 40,
          pressure_msl: 1015,
          wind_speed_10m: 6,
          wind_direction_10m: 90,
          cloud_cover: 10,
          weather_code: 0,
          is_day: 1,
          precipitation: 0,
        },
        hourly: {
          time: ['2026-07-11T17:00', '2026-07-11T18:00Z'],
          temperature_2m: [75, 77],
          apparent_temperature: [76, 78],
          relative_humidity_2m: [40, 42],
          pressure_msl: [1015, 1015],
          wind_speed_10m: [6, 7],
          wind_direction_10m: [90, 95],
          cloud_cover: [10, 15],
          visibility: [10000, 10000],
          uv_index: [6, 7],
          weather_code: [0, 1],
          is_day: [1, 1],
          precipitation_probability: [0, 5],
          precipitation: [0, 0],
        },
        daily: {
          time: ['2026-07-11'],
          weather_code: [0],
          temperature_2m_max: [82],
          temperature_2m_min: [64],
          apparent_temperature_max: [84],
          apparent_temperature_min: [63],
          wind_speed_10m_max: [10],
          wind_direction_10m_dominant: [90],
          uv_index_max: [7],
          precipitation_probability_max: [10],
          precipitation_sum: [0],
        },
      }),
    });

    const originalFetch = global.fetch;
    global.fetch = fetchMock as unknown as typeof fetch;
    try {
      const svc = new WeatherApiService();
      const res = await svc.getWeatherForecast(40.8296, -73.9262);
      expect(fetchMock).toHaveBeenCalledTimes(1);
      const calledUrl = String(fetchMock.mock.calls[0][0]);
      expect(calledUrl).toContain('timezone=GMT');
      expect(res.hourly[0].time).toBe('2026-07-11T17:00Z');
      expect(res.hourly[1].time).toBe('2026-07-11T18:00Z');
      expect(new Date(res.hourly[0].time).toISOString()).toBe('2026-07-11T17:00:00.000Z');
    } finally {
      global.fetch = originalFetch;
    }
  });
});

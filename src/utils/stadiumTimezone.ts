/**
 * Stadium Timezone Utilities
 * Provides accurate timezone handling for stadium-specific solar calculations
 */
import { stadiumLocalToUTC } from './stadiumTime';

/**
 * Get the UTC offset in hours for a specific timezone and date
 * Accounts for daylight saving time transitions
 */
export function getTimezoneOffset(date: Date, timezone: string): number {
  // Create formatter for the specific timezone
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZoneName: 'longOffset'
  });

  // Format the date in the target timezone
  const parts = formatter.formatToParts(date);
  const timeZoneName = parts.find(p => p.type === 'timeZoneName')?.value || '';
  
  // Extract offset from timezone name (e.g., "GMT-07:00" -> -7)
  const match = timeZoneName.match(/GMT([+-]\d{1,2}):?(\d{2})?/);
  if (match) {
    const hours = parseInt(match[1]);
    const minutes = match[2] ? parseInt(match[2]) : 0;
    return hours + (hours < 0 ? -minutes / 60 : minutes / 60);
  }

  // Fallback: calculate offset by comparing local and UTC times
  const utcDate = new Date(date.toLocaleString('en-US', { timeZone: 'UTC' }));
  const tzDate = new Date(date.toLocaleString('en-US', { timeZone: timezone }));
  return (tzDate.getTime() - utcDate.getTime()) / (1000 * 60 * 60);
}

/**
 * Convert a local date/time string to a Date object in the stadium's timezone.
 * Delegates to `stadiumLocalToUTC` (date-fns-tz `fromZonedTime`) so spring-forward
 * and fall-back DST transitions resolve accurately without off-by-one-hour drift.
 * @param localDateTimeStr - Local date/time string (e.g., "2024-07-04 15:00:00")
 * @param timezone - IANA timezone identifier (e.g., "America/New_York")
 */
export function createStadiumDate(localDateTimeStr: string, timezone: string): Date {
  const [datePart, timePart] = localDateTimeStr.trim().split(/[ T]/);
  return stadiumLocalToUTC(datePart, timePart || '12:00:00', timezone);
}

/**
 * Get the current instant (UTC Date); callers formatting local wall-clock time
 * should use `formatStadiumLocal(new Date(), timezone, pattern)`.
 */
export function getCurrentStadiumTime(_timezone: string): Date {
  return new Date();
}

/**
 * Check if a date is during daylight saving time for a timezone.
 * Returns false for non-DST zones like America/Phoenix where January and July
 * offsets are identical.
 */
export function isDST(date: Date, timezone: string): boolean {
  const year = date.getUTCFullYear();
  const january = new Date(Date.UTC(year, 0, 15, 12));
  const july = new Date(Date.UTC(year, 6, 15, 12));

  const janOffset = getTimezoneOffset(january, timezone);
  const julOffset = getTimezoneOffset(july, timezone);
  if (janOffset === julOffset) return false;

  const currentOffset = getTimezoneOffset(date, timezone);
  const maxOffset = Math.max(janOffset, julOffset);
  return currentOffset === maxOffset;
}

/**
 * Stadium timezone database with DST rules
 */
export const STADIUM_TIMEZONES = {
  // Eastern Time
  'America/New_York': { standard: -5, dst: -4, months: [3, 11] },
  'America/Toronto': { standard: -5, dst: -4, months: [3, 11] },
  
  // Central Time
  'America/Chicago': { standard: -6, dst: -5, months: [3, 11] },
  
  // Mountain Time
  'America/Denver': { standard: -7, dst: -6, months: [3, 11] },
  'America/Phoenix': { standard: -7, dst: -7, months: null }, // No DST
  
  // Pacific Time
  'America/Los_Angeles': { standard: -8, dst: -7, months: [3, 11] },
  
  // Special cases
  'Pacific/Honolulu': { standard: -10, dst: -10, months: null }, // No DST
} as const;

/**
 * Get accurate timezone offset for NREL calculations
 * @param date - The date to check
 * @param timezone - IANA timezone identifier
 * @returns Offset in hours from UTC
 */
export function getNRELTimezoneOffset(date: Date, timezone: string): number {
  // Use the accurate offset calculation
  return getTimezoneOffset(date, timezone);
}

/**
 * Convert Date to UTC components for NREL algorithm
 */
export function dateToUTCComponents(date: Date): {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
} {
  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
    hour: date.getUTCHours(),
    minute: date.getUTCMinutes(),
    second: date.getUTCSeconds()
  };
}

/**
 * Validate timezone string
 */
export function isValidTimezone(timezone: string): boolean {
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: timezone });
    return true;
  } catch {
    return false;
  }
}
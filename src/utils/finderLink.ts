import { ALL_UNIFIED_VENUES, type UnifiedVenue } from '../data/unifiedVenues';
import { formatStadiumLocal, stadiumLocalToUTC } from './stadiumTime';

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^\d{2}:\d{2}$/;
const LOCAL_ISO_RE = /^(\d{4}-\d{2}-\d{2})[T ](\d{2}:\d{2})(?::\d{2})?$/;

/**
 * The park and the time a finder link names:
 *   - `?venue=` (older links: `?stadium=`)
 *   - `?datetime=` (ISO with offset, or timezone-less local ISO interpreted in the venue's timezone)
 *   - `?date=YYYY-MM-DD&time=HH:MM` (interpreted in the venue's IANA timezone)
 */
export function readFinderLink(search: string): { venue?: UnifiedVenue; dateTime?: Date } {
  const params = new URLSearchParams(search);
  const id = params.get('venue') || params.get('stadium');
  const venue = ALL_UNIFIED_VENUES.find((v) => v.id === id);

  const tz = venue?.timezone || 'UTC';
  const rawDate = params.get('date')?.trim();
  const rawTime = params.get('time')?.trim();
  if (rawDate && DATE_RE.test(rawDate) && rawTime && TIME_RE.test(rawTime)) {
    try {
      const parsed = stadiumLocalToUTC(rawDate, rawTime, tz);
      if (!Number.isNaN(parsed.getTime())) {
        return { venue, dateTime: parsed };
      }
    } catch {
      // Fall through to invalid date handling.
    }
  }

  const rawDateTime = params.get('datetime')?.trim() ?? '';
  if (rawDateTime) {
    // If no explicit timezone offset (`Z` or `±HH:MM`) is present, parse in the venue's timezone
    // rather than the browser's local timezone.
    const localMatch = rawDateTime.match(LOCAL_ISO_RE);
    if (localMatch) {
      try {
        const parsed = stadiumLocalToUTC(localMatch[1], localMatch[2], tz);
        return { venue, dateTime: Number.isNaN(parsed.getTime()) ? undefined : parsed };
      } catch {
        return { venue, dateTime: undefined };
      }
    }
    const parsed = new Date(rawDateTime);
    return {
      venue,
      dateTime: Number.isNaN(parsed.getTime()) ? undefined : parsed,
    };
  }

  return { venue, dateTime: undefined };
}

/** Build a shareable `/seats-shade-finder` link preserving venue and stadium-local date/time. */
export function buildFinderLink(
  origin: string,
  venueId: string,
  dateTime?: Date | null,
  timeZone = 'America/New_York',
): string {
  const params = new URLSearchParams();
  params.set('venue', venueId);
  if (dateTime && !Number.isNaN(dateTime.getTime())) {
    params.set('date', formatStadiumLocal(dateTime, timeZone, 'yyyy-MM-dd'));
    params.set('time', formatStadiumLocal(dateTime, timeZone, 'HH:mm'));
  }
  return `${origin}/seats-shade-finder?${params.toString()}`;
}

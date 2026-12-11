import { parseDate as parseCalendarDate } from './date-utils';

/** Parses YYYY-MM-DD into the start of that calendar day in the local timezone. Years: 0001–9999. */
export function parseDate(value: string): Date | null {
    const parts = parseCalendarDate(value);

    if (!parts) {
        return null;
    }

    // setFullYear avoids the Date constructor's special handling of years 00–99.
    const date = new Date(0);

    date.setFullYear(parts.year, parts.month - 1, parts.day);
    date.setHours(0, 0, 0, 0);

    // Some zones skipped an entire calendar day. Never silently return another date.
    return date.getFullYear() === parts.year &&
        date.getMonth() === parts.month - 1 &&
        date.getDate() === parts.day
        ? date
        : null;
}

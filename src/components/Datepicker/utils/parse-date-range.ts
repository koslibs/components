import { parseDate } from './parse-date';

/** Parses an inclusive YYYY-MM-DD/YYYY-MM-DD range into independent local dates. */
export function parseDateRange(value: string): { from: Date; to: Date } | null {
    const parts = value.split('/');
    const [start, end] = parts;

    if (parts.length !== 2 || start > end) {
        return null;
    }

    const from = parseDate(start);
    const to = parseDate(end);

    return from && to ? { from, to } : null;
}

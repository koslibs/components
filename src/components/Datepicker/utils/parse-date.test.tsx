import { expect, test } from '@koslibs/builder/rstest';

import { parseDate, parseDateRange } from '..';

test('public parseDate returns independent local calendar dates including early years', () => {
    for (const [value, parts] of [
        ['2026-12-08', [2026, 12, 8]],
        ['2028-02-29', [2028, 2, 29]],
        ['2000-02-29', [2000, 2, 29]],
        ['0001-01-01', [1, 1, 1]],
        ['0099-12-31', [99, 12, 31]],
        ['9999-12-31', [9999, 12, 31]],
    ] as const) {
        const date = parseDate(value)!;

        expect(date).toBeInstanceOf(Date);
        expect([date.getFullYear(), date.getMonth() + 1, date.getDate()]).toEqual(parts);
        expect([
            date.getHours(),
            date.getMinutes(),
            date.getSeconds(),
            date.getMilliseconds(),
        ]).toEqual([0, 0, 0, 0]);
        expect(parseDate(value)).not.toBe(date);
    }
});

test('public parsers reject invalid dates and other formats without coercion', () => {
    for (const value of [
        'week',
        '',
        '2026-2-08',
        '2026-02-29',
        '1900-02-29',
        '2026-04-31',
        '0000-01-01',
        '10000-01-01',
        '2026-00-01',
        '2026-13-01',
        '2026-01-00',
        ' 2026-12-08',
        '2026-12-08\n',
        '2026-12-08T00:00:00Z',
        '8 Dec 2026',
    ]) {
        expect(parseDate(value)).toBeNull();
        expect(parseDateRange(`${value}/2026-12-21`)).toBeNull();
    }

    expect(parseDate('2026-12-08/2026-12-21')).toBeNull();
    expect(parseDateRange('2026-12-08')).toBeNull();
    expect(parseDateRange('2026-12-21/2026-12-08')).toBeNull();
    expect(parseDateRange('2026-12-08/2026-12-21/2026-12-22')).toBeNull();
    expect(parseDateRange('2026-12-08/2026-02-29')).toBeNull();
});

test('public range parser creates both inclusive boundaries as local dates across DST', () => {
    const range = parseDateRange('2026-03-08/2026-03-09')!;

    expect([
        range.from.getFullYear(),
        range.from.getMonth(),
        range.from.getDate(),
        range.from.getHours(),
    ]).toEqual([2026, 2, 8, 0]);
    expect([
        range.to.getFullYear(),
        range.to.getMonth(),
        range.to.getDate(),
        range.to.getHours(),
    ]).toEqual([2026, 2, 9, 0]);

    const sameDay = parseDateRange('2026-12-08/2026-12-08')!;

    expect(sameDay.from.getTime()).toBe(sameDay.to.getTime());
    expect(sameDay.from).not.toBe(sameDay.to);

    if (process.env.TZ === 'America/New_York') {
        expect(range.from.getTimezoneOffset()).toBe(300);
        expect(range.to.getTimezoneOffset()).toBe(240);
        expect(range.to.getTime() - range.from.getTime()).toBe(23 * 60 * 60 * 1000);
    }
});

test('a calendar day absent in the requested local timezone never rolls into another day', () => {
    if (process.env.TZ !== 'Pacific/Apia') {
        return;
    }

    expect(parseDate('2011-12-30')).toBeNull();
    expect(parseDateRange('2011-12-30/2011-12-31')).toBeNull();
    expect(parseDate('2011-12-31')!.getDate()).toBe(31);
});

import type { DatepickerRange } from '../../Datepicker/types';
import { parseDate } from '../../Datepicker/utils/date-utils';

import { formatChipDate } from './format-chip-date';
import { formatChipRange } from './format-chip-range';

export function dateChipValue(
    value: string | null,
    mode: 'single' | 'range'
): { value: string | DatepickerRange; label: string } | null {
    if (value === null) {
        return null;
    }

    if (mode === 'single') {
        const date = parseDate(value);

        return date ? { value, label: formatChipDate(date) } : null;
    }

    const parts = value.split('/');
    const [from, to] = parts;

    if (parts.length !== 2 || from > to) {
        return null;
    }

    const start = parseDate(from);
    const end = parseDate(to);

    return start && end ? { value: { from, to }, label: formatChipRange(start, end) } : null;
}

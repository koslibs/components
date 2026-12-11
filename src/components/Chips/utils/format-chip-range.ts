import type { parseDate } from '../../Datepicker/utils/date-utils';

import { formatChipDate } from './format-chip-date';
import { formatChipMonth } from './format-chip-month';

export function formatChipRange(
    from: NonNullable<ReturnType<typeof parseDate>>,
    to: NonNullable<ReturnType<typeof parseDate>>
) {
    if (from.year !== to.year) {
        return `${formatChipDate(from)} – ${formatChipDate(to)}`;
    }

    if (from.month !== to.month) {
        return `${from.day} ${formatChipMonth(from.month)} – ${formatChipDate(to)}`;
    }

    if (from.day === to.day) {
        return formatChipDate(from);
    }

    return `${from.day} – ${formatChipDate(to)}`;
}

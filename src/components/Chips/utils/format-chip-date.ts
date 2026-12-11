import type { parseDate } from '../../Datepicker/utils/date-utils';

import { formatChipMonth } from './format-chip-month';

export function formatChipDate({ year, month, day }: NonNullable<ReturnType<typeof parseDate>>) {
    return `${day} ${formatChipMonth(month)} ${year}`;
}

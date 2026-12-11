import { MONTH_NAMES } from '../../Datepicker/utils/date-utils';

export function formatChipMonth(month: number) {
    return month === 9 ? 'Sept' : MONTH_NAMES[month - 1].slice(0, 3);
}

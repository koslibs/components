import { Chip } from '..';

import { MemoChip } from './memo-chip.spec';

export function PeriodChips() {
    return (
        <div>
            <Chip value="all">All</Chip>
            <MemoChip value="week">Week</MemoChip>
            <MemoChip type="date-range" dataTestId="custom">
                Custom range
            </MemoChip>
        </div>
    );
}

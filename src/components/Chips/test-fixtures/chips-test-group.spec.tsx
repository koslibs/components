import { forwardRef } from 'react';

import { Chip, Chips, type ChipsSingleProps } from '..';

type ChipsTestGroupProps = Omit<ChipsSingleProps, 'children'> & {
    dateType?: 'date-single' | 'date-range';
    dateDisabled?: boolean;
};

export const ChipsTestGroup = forwardRef<HTMLFieldSetElement, ChipsTestGroupProps>(
    ({ dateType = 'date-range', dateDisabled = false, ...props }, ref) => {
        return (
            <Chips {...props} ref={ref} dataTestId="chips">
                <Chip value="all">All</Chip>
                <Chip value="week">Week</Chip>
                <Chip value="blocked" disabled>
                    Blocked
                </Chip>
                <Chip type={dateType} disabled={dateDisabled} dataTestId="custom">
                    Custom range
                </Chip>
            </Chips>
        );
    }
);

ChipsTestGroup.displayName = 'ChipsTestGroup';

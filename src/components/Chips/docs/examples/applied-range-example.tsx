import { Chip, Chips, type ChipsSingleProps } from '../..';

type AppliedRangeExampleProps = Pick<ChipsSingleProps, 'view'>;

export function AppliedRangeExample({ view }: AppliedRangeExampleProps) {
    return (
        <Chips view={view} defaultValue="2026-11-28/2026-12-08">
            <Chip value="all">All</Chip>
            <Chip type="date-range">Custom range</Chip>
        </Chips>
    );
}

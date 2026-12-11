import { Chip, Chips, type ChipsSingleProps } from '../..';

type PeriodExampleProps = Pick<ChipsSingleProps, 'view'>;

export function PeriodExample({ view }: PeriodExampleProps) {
    return (
        <Chips view={view} defaultValue="month">
            <Chip value="all">All</Chip>
            <Chip value="week">Week</Chip>
            <Chip value="month">Month</Chip>
            <Chip type="date-range">Custom range</Chip>
        </Chips>
    );
}

import { Chip, Chips, type ChipsSingleProps } from '../..';

type DisabledDateExampleProps = Pick<ChipsSingleProps, 'view'>;

export function DisabledDateExample({ view }: DisabledDateExampleProps) {
    return (
        <Chips view={view} defaultValue="week">
            <Chip value="all">All</Chip>
            <Chip value="week">Week</Chip>
            <Chip type="date-range" disabled>
                Custom range
            </Chip>
        </Chips>
    );
}

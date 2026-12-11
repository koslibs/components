import { Chip, Chips, type ChipsSingleProps } from '../..';

type DisabledSelectedDateExampleProps = Pick<ChipsSingleProps, 'view'>;

export function DisabledSelectedDateExample({ view }: DisabledSelectedDateExampleProps) {
    return (
        <Chips view={view} disabled defaultValue="2026-12-08">
            <Chip value="all">All</Chip>
            <Chip type="date-single">Choose date</Chip>
        </Chips>
    );
}

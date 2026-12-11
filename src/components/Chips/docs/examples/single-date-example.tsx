import { Chip, Chips, type ChipsSingleProps } from '../..';

type SingleDateExampleProps = Pick<ChipsSingleProps, 'view'>;

export function SingleDateExample({ view }: SingleDateExampleProps) {
    return (
        <Chips view={view}>
            <Chip value="today">Today</Chip>
            <Chip type="date-single">Choose date</Chip>
        </Chips>
    );
}

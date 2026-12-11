import { Chip } from '../..';

type PositionChipsProps = {
    positions?: readonly string[];
    includeDisabled?: boolean;
};

const defaultPositions = ['All', 'UTG', 'UTG+1', 'UTG+2', 'MP', 'HJ', 'CO', 'BTN', 'SB', 'BB'];

export function PositionChips({
    positions = defaultPositions,
    includeDisabled = false,
}: PositionChipsProps) {
    return (
        <>
            {positions.map((label) => (
                <Chip key={label} value={label.toLowerCase()}>
                    {label}
                </Chip>
            ))}
            {includeDisabled && (
                <Chip value="unknown" disabled>
                    Unknown (0)
                </Chip>
            )}
        </>
    );
}

import { Chip } from '..';

type ChipsOptionsProps = {
    options?: readonly { value: string; label: string; disabled?: boolean }[];
};

export const defaultOptions = [
    { value: 'all', label: 'All' },
    { value: 'co', label: 'CO' },
    { value: 'btn', label: 'BTN' },
    { value: 'unknown', label: 'Unknown (0)', disabled: true },
];

export function ChipsOptions({ options = defaultOptions }: ChipsOptionsProps) {
    return (
        <>
            {options.map((item) => (
                <Chip key={item.value} value={item.value} disabled={item.disabled}>
                    {item.label}
                </Chip>
            ))}
        </>
    );
}

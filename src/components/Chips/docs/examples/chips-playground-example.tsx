import { useEffect, useState } from 'react';

import { Chips, type ChipsProps, type ChipsSingleProps, type ChipsMultipleProps } from '../..';

import { PositionChips } from './position-chips';

type ChipsPlaygroundExampleProps = ChipsProps;

export function ChipsPlaygroundExample(args: ChipsPlaygroundExampleProps) {
    const initialValue = args.value === undefined ? args.defaultValue : args.value;

    const [value, setValue] = useState(initialValue);

    useEffect(() => {
        setValue(initialValue);
    }, [initialValue, args.multiselect]);

    if (args.multiselect) {
        const handleChange: NonNullable<ChipsMultipleProps['onChange']> = (event, payload) => {
            setValue(payload.value);
            args.onChange?.(event, payload);
        };

        return (
            <Chips
                {...args}
                value={typeof value === 'object' && value !== null ? value : []}
                onChange={handleChange}
            >
                {args.children === undefined ? <PositionChips /> : args.children}
            </Chips>
        );
    }

    const handleChange: NonNullable<ChipsSingleProps['onChange']> = (event, payload) => {
        setValue(payload.value);
        args.onChange?.(event, payload);
    };

    return (
        <Chips {...args} value={typeof value === 'string' ? value : null} onChange={handleChange}>
            {args.children === undefined ? <PositionChips /> : args.children}
        </Chips>
    );
}

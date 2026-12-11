import { useState } from 'react';

import type { ChipsProps } from '../chips';
import type { ChipsSelection } from '../chips-context';

export function useChipsState(props: ChipsProps): ChipsSelection {
    const { multiselect, onChange } = props;
    const controlled = props.value !== undefined;

    const [localValue, setLocalValue] = useState(props.defaultValue);

    const rawValue = controlled ? props.value : localValue;

    if (multiselect) {
        const value =
            typeof rawValue === 'object' && rawValue !== null ? [...new Set(rawValue)] : [];

        return {
            multiselect: true,
            value,
            select(event, { value: next }) {
                if (
                    props.disabled ||
                    next === null ||
                    value.includes(next) === event.currentTarget.checked
                ) {
                    return;
                }

                const nextValue = event.currentTarget.checked
                    ? [...value, next]
                    : value.filter((item) => item !== next);

                if (!controlled) {
                    setLocalValue(nextValue);
                }

                onChange?.(event, { value: nextValue });
            },
        };
    }

    const value = typeof rawValue === 'string' ? rawValue : null;

    return {
        multiselect: false,
        value,
        select(event, payload) {
            if (props.disabled || payload.value === value) {
                return;
            }

            if (!controlled) {
                setLocalValue(payload.value);
            }

            onChange?.(event, payload);
        },
    };
}

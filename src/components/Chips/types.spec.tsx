import type { ChangeEvent } from 'react';

import {
    parseDate,
    parseDateRange,
    type Chip as RootChip,
    type ChipsSingleChangePayload,
} from '../../index';

import {
    type Chips,
    type ChipProps,
    type ChipsProps,
    type ChipsSingleProps,
    type ChipsMultipleProps,
} from '.';

declare const singleChange: NonNullable<ChipsSingleProps['onChange']>;

declare const multipleChange: NonNullable<ChipsMultipleProps['onChange']>;

declare const inputOnlyChange: (
    event: ChangeEvent<HTMLInputElement>,
    payload: ChipsSingleChangePayload
) => void;

type ComponentProps = Parameters<typeof Chips>[0];

export const extractedSingleChange: NonNullable<
    Extract<ChipsProps, { multiselect?: false }>['onChange']
> = (event, { value, label }) => [
    event.currentTarget.tagName,
    value?.toUpperCase(),
    label?.toUpperCase(),
];

export const single: ComponentProps = {
    children: null,
    view: 'primary',
    onChange(event, { value, label }) {
        return [event.currentTarget.tagName, value?.toUpperCase(), label?.toUpperCase()];
    },
};

export const multiple: ComponentProps = {
    children: null,
    view: 'secondary',
    multiselect: true,
    value: ['co'],
    onChange(event, { value }) {
        return event.currentTarget.checked && value.join(',');
    },
};

export const singleWithHandler: ChipsProps = {
    children: null,
    value: 'all',
    onChange: singleChange,
};

export const multipleWithHandler: ChipsProps = {
    children: null,
    multiselect: true,
    defaultValue: ['co'] as const,
    onChange: multipleChange,
};

export const rootChip: Parameters<typeof RootChip>[0] = { type: 'date-single', children: 'Date' };

export const defaultChip: ChipProps = { value: 'week', children: 'Week' };

export const rangeChip: ChipProps = { type: 'date-range', children: 'Range' };

export const invalidItems: ChipsProps = {
    children: null,
    // @ts-expect-error items was removed in 2.0
    items: [],
};

export const invalidGroupView: ChipsProps = {
    children: null,
    // @ts-expect-error Chips supports only primary and secondary views
    view: 'accent',
};

export const invalidChipView: ChipProps = {
    value: 'week',
    children: 'Week',
    // @ts-expect-error the view belongs to the entire group
    view: 'secondary',
};

export const invalidSingle: ChipsSingleProps = {
    children: null,
    // @ts-expect-error single selection takes a string or null
    value: ['week'],
};

export const invalidMultiple: ChipsMultipleProps = {
    children: null,
    multiselect: true,
    // @ts-expect-error multiselect takes an array
    value: 'week',
};

export const oldDateType: ChipProps = {
    children: 'Date',
    // @ts-expect-error date-single and date-range replace the old date type
    type: 'date',
};

export const invalidDateMode: ChipProps = {
    type: 'date-single',
    children: 'Date',
    // @ts-expect-error Chip does not expose a mode prop
    mode: 'single',
};

export const invalidRangeMode: ChipProps = {
    type: 'date-range',
    children: 'Range',
    // @ts-expect-error Chip does not expose a mode prop
    mode: 'range',
};

// @ts-expect-error default chips require a value
export const missingValue: ChipProps = { children: 'All' };

// @ts-expect-error calendar values belong to the group
export const invalidDateValue: ChipProps = {
    type: 'date-single',
    children: 'Date',
    value: 'custom',
};

export const invalidLabel: ChipProps = {
    value: 'all',
    // @ts-expect-error labels are strings
    children: 42,
};

export const invalidSingleHandler: ChipsSingleProps = {
    children: null,
    // @ts-expect-error single selection also emits Apply button events
    onChange: inputOnlyChange,
};

export const parsedDate: Date | null = parseDate('2026-12-08');

export const parsedRange: { from: Date; to: Date } | null = parseDateRange('2026-12-08/2026-12-21');

export const emptyPayload: ChipsSingleChangePayload = { value: null, label: null };

// @ts-expect-error an empty selection must have an empty label
export const invalidPayload: ChipsSingleChangePayload = { value: null, label: 'Date' };

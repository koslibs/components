import type { Meta, StoryObj } from '@koslibs/builder/storybook';

import { Chips } from '..';

import { ChipsDocs } from './chips.docs';
import { AppliedRangeExample } from './examples/applied-range-example';
import { ChipsPlaygroundExample } from './examples/chips-playground-example';
import { DisabledChipsExample } from './examples/disabled-chips-example';
import { DisabledDateExample } from './examples/disabled-date-example';
import { DisabledSelectedDateExample } from './examples/disabled-selected-date-example';
import { LongLabelsExample } from './examples/long-labels-example';
import { PeriodExample } from './examples/period-example';
import { SingleDateExample } from './examples/single-date-example';

const meta = {
    title: 'Components/Chips',
    component: Chips,
    tags: ['autodocs'],
    parameters: {
        layout: 'padded',
        docs: {
            page: ChipsDocs,
            description: {
                component:
                    'Группа выбора через дочерние Chip и React Context. Одиночный выбор, multiselect обычных чипов и календарный выбор даты или диапазона.',
            },
        },
    },
    args: {
        children: undefined,
        view: 'primary',
        multiselect: false,
        disabled: false,
        dataTestId: 'chips',
    },
    argTypes: {
        children: { control: false },
        view: { control: 'select', options: ['primary', 'secondary'] },
        multiselect: { control: 'boolean' },
        disabled: { control: 'boolean' },
        value: { control: 'object' },
        defaultValue: { control: 'object' },
        ref: { table: { disable: true } },
    },
    render: ChipsPlaygroundExample,
} satisfies Meta<typeof Chips>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { args: { defaultValue: 'all' } };
export const Secondary: Story = { args: { view: 'secondary', defaultValue: 'btn' } };
export const Multiselect: Story = { args: { multiselect: true, defaultValue: ['co', 'btn'] } };
export const SecondaryMultiselect: Story = {
    args: { view: 'secondary', multiselect: true, defaultValue: ['co', 'btn'] },
};
export const Disabled: Story = { args: { defaultValue: 'btn', disabled: true } };
export const DisabledChips: Story = { render: DisabledChipsExample };
export const Empty: Story = { args: { children: null } };
export const SingleDate: Story = { render: SingleDateExample };
export const RangeWithPresets: Story = { render: PeriodExample };
export const SecondaryRange: Story = { args: { view: 'secondary' }, render: PeriodExample };
export const AppliedRange: Story = { render: AppliedRangeExample };
export const DisabledDateChip: Story = { render: DisabledDateExample };
export const DisabledSelectedDate: Story = { render: DisabledSelectedDateExample };
export const LongLabels: Story = { render: LongLabelsExample };

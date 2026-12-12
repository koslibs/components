import type { Meta, StoryObj } from '@koslibs/builder/storybook';

import { Switch } from '..';

import { SwitchSettingExample } from './switch-setting-example';
import { SwitchDocs } from './switch.docs';

const meta = {
    title: 'Components/Switch',
    component: Switch,
    tags: ['autodocs'],
    parameters: {
        layout: 'padded',
        docs: {
            page: SwitchDocs,
            description: {
                component: 'Переключатель для настройки, которая применяется сразу после нажатия.',
            },
        },
    },
    args: { 'aria-label': 'Hide hands without actions', disabled: false },
    argTypes: {
        checked: { control: 'boolean' },
        defaultChecked: { control: 'boolean' },
        disabled: { control: 'boolean' },
        ref: { table: { disable: true } },
    },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
export const Checked: Story = { args: { defaultChecked: true } };
export const Disabled: Story = { args: { disabled: true } };
export const DisabledChecked: Story = { args: { disabled: true, defaultChecked: true } };
export const SettingRow: Story = { render: SwitchSettingExample };

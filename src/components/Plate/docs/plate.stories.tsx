import type { Meta, StoryObj } from '@koslibs/builder/storybook';

import { Plate } from '..';

import { PlateActions } from './plate-actions';
import { PlateControls } from './plate-controls';
import { PlateLayout } from './plate-layout';
import { PlatePlayground } from './plate-playground';
import { PlateViews } from './plate-views';
import { PlateDocs } from './plate.docs';

const meta = {
    title: 'Components/Plate',
    component: Plate,
    tags: ['autodocs'],
    parameters: {
        layout: 'padded',
        docs: {
            page: PlateDocs,
            description: {
                component:
                    'Plate объясняет ситуацию рядом с тем местом, где она возникла. Для короткой метки используйте Status. Переключатель темы в Storybook меняет все примеры в Light и Dark.',
            },
        },
    },
    args: {
        view: 'common',
        title: 'Как учитываются курсы валют',
        children:
            'Финансовые результаты используют сохранённые курсы на дату турнира. Обновление текущих курсов не меняет историю.',
        titleView: 'bold',
        contentColor: 'primary',
        border: true,
        rounded: true,
        shadow: false,
        limitContentWidth: true,
        foldable: false,
        defaultFolded: false,
        hasCloser: false,
        dataTestId: 'plate',
    },
    argTypes: {
        view: {
            control: 'select',
            options: ['common', 'positive', 'negative', 'attention', 'custom'],
        },
        title: { control: 'text' },
        children: { control: 'text' },
        titleView: { control: 'radio', options: ['bold', 'light'] },
        contentColor: { control: 'radio', options: ['primary', 'secondary'] },
        background: { control: 'color', if: { arg: 'view', eq: 'custom' } },
        borderColor: { control: 'color', if: { arg: 'view', eq: 'custom' } },
        rowLimit: { control: 'select', options: [undefined, 1, 2, 3] },
        leftAddons: { control: false },
        buttons: { control: false },
        subAddons: { control: false },
        folded: { control: false },
        defaultFolded: { if: { arg: 'foldable', eq: true } },
        hasCloser: { if: { arg: 'foldable', eq: false } },
        onToggle: { action: 'onToggle' },
        onClose: { action: 'onClose' },
        ref: { table: { disable: true } },
    },
} satisfies Meta<typeof Plate>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { render: PlatePlayground };

export const Views: Story = {
    render: PlateViews,
    parameters: { controls: { disable: true } },
};

export const Layout: Story = {
    render: PlateLayout,
    parameters: { controls: { disable: true } },
};

export const Actions: Story = {
    render: PlateActions,
    parameters: { controls: { disable: true } },
};

export const FoldAndClose: Story = {
    render: PlateControls,
    parameters: { controls: { disable: true } },
};

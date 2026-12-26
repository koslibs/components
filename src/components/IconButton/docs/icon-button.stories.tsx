import type { Meta, StoryObj } from '@koslibs/builder/storybook';

import { IconButton } from '..';

import {
    IconButtonPlayground,
    type IconButtonPlaygroundProps,
    iconNames,
} from './icon-button-playground';
import { IconButtonSizes, sizes } from './icon-button-sizes';
import { IconButtonStates } from './icon-button-states';
import { IconButtonDocs } from './icon-button.docs';

const meta = {
    title: 'Components/IconButton',
    component: IconButton,
    tags: ['autodocs'],
    parameters: {
        layout: 'padded',
        docs: {
            page: IconButtonDocs,
            description: {
                component:
                    'Кнопка для одного действия с узнаваемой иконкой. Для действия с текстом или подписью используйте Button. Тему Light или Dark можно выбрать на панели Storybook.',
            },
        },
    },
    args: {
        title: 'Добавить',
        view: 'primary',
        size: 40,
        shape: 'rectangular',
        loading: false,
        disabled: false,
    },
    argTypes: {
        Icon: {
            control: 'select',
            options: iconNames,
            description:
                'Компонент SVG-иконки из @koslibs/icons или собственный компонент с width и height.',
        },
        title: { control: 'text', description: 'Краткое название действия.' },
        view: {
            control: 'select',
            options: [
                'primary',
                'secondary',
                'accent',
                'outlined',
                'transparent',
                'text',
                'status',
            ],
            description: 'Оформление кнопки. Для status укажите tone.',
        },
        tone: {
            control: 'select',
            options: [
                'positive',
                'attention',
                'purple',
                'neutral',
                'negative',
                'info',
                'teal',
                'sand',
            ],
            if: { arg: 'view', eq: 'status' },
            description: 'Обязательная пара цветов для status.',
        },
        selected: {
            control: 'boolean',
            description: 'Выделяет действие с тоном attention золотистым фоном.',
        },
        size: { control: 'select', options: sizes, description: 'Сторона кнопки в пикселях.' },
        shape: {
            control: 'inline-radio',
            options: ['rectangular', 'rounded'],
            description: 'Квадрат с радиусом 8 px или круг.',
        },
        disabled: { control: 'boolean', description: 'Блокирует действие.' },
        loading: {
            control: 'boolean',
            description: 'Показывает Spinner вместо значка и блокирует повторное нажатие.',
        },
        ref: { table: { disable: true } },
    },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<IconButtonPlaygroundProps>;

export const Playground: Story = {
    render: IconButtonPlayground,
    args: { Icon: 'PlusIcon', tone: 'positive' },
    parameters: { controls: { exclude: ['selected'] } },
};

export const Sizes: Story = {
    render: IconButtonSizes,
    parameters: { controls: { disable: true } },
};

export const States: Story = {
    render: IconButtonStates,
    parameters: { controls: { disable: true } },
};

export const Selected: Story = {
    render: IconButtonPlayground,
    parameters: {
        controls: {
            include: ['selected', 'size', 'shape', 'disabled', 'loading', 'title', 'Icon'],
        },
    },
    args: {
        view: 'status',
        tone: 'attention',
        selected: true,
        size: 32,
        Icon: 'FlagFilledIcon',
        title: 'Снять отметку для разбора',
    },
};

import type { Meta, StoryObj } from '@koslibs/builder/storybook';

import { TypographyText } from '../text';

import { roleSamples } from './role-samples';
import { TypographyPlayground, type TypographyPlaygroundProps } from './typography-playground';
import { TypographyTheme } from './typography-theme';
import { TypographyDocs } from './typography.docs';

const meta = {
    title: 'Components/Typography',
    component: TypographyText,
    render: TypographyPlayground,
    tags: ['autodocs'],
    parameters: {
        layout: 'padded',
        docs: {
            page: TypographyDocs,
            description: {
                component:
                    'TypographyText и TypographyTitle используют Inter через --font-primary. Размер, вес и цвет задаются отдельно от HTML-тега. Основные размеры и начертания взяты из макета GullEye.',
            },
        },
    },
    args: {
        inverse: false,
        interactive: false,
        children: 'GullEye — статистика и история раздач',
        size: 13,
        weight: 'regular',
        color: 'inherit',
        tag: 'span',
        caps: false,
        monospaceNumbers: false,
        dataTestId: 'typography-playground',
    },
    argTypes: {
        children: { control: 'text', description: 'Содержимое текста.' },
        size: {
            control: 'select',
            options: [8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 20],
            description: 'Размер TypographyText в пикселях. По умолчанию 13.',
        },
        weight: {
            control: 'inline-radio',
            options: ['regular', 'medium', 'semibold', 'bold'],
            description: 'Толщина: 400, 500, 600 или 700.',
        },
        color: {
            control: 'select',
            options: ['inherit', ...roleSamples.map(([color]) => color)],
            description: 'Семантический цвет. По умолчанию inherit.',
        },
        theme: {
            control: 'inline-radio',
            options: [undefined, 'light', 'dark'],
            description:
                'По умолчанию действует тема Storybook. Для локального примера выберите light или dark.',
        },
        inverse: { control: 'boolean', description: 'Контрастный вариант цвета в текущей теме.' },
        interactive: {
            control: 'boolean',
            description: 'Наведение и нажатие для выбранной роли, кроме disabled и inherit.',
        },
        tag: {
            control: 'inline-radio',
            options: ['span', 'p', 'div', 'li'],
            description: 'HTML-тег TypographyText. Для li используйте родительский список.',
        },
        caps: { control: 'boolean', description: 'Верхний регистр.' },
        monospaceNumbers: { control: 'boolean', description: 'Цифры одинаковой ширины.' },
        rowLimit: {
            control: 'select',
            options: [undefined, 1, 2, 3],
            description: 'Число видимых строк. Без значения текст не обрезается.',
        },
        className: { control: 'text', description: 'Дополнительный CSS-класс.' },
        style: { control: 'object', description: 'Инлайн-стили корневого элемента.' },
        dataTestId: { control: 'text', description: 'Значение атрибута data-test-id.' },
    },
} satisfies Meta<TypographyPlaygroundProps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Light: Story = {
    render: TypographyTheme,
    args: { theme: 'light' },
    parameters: { controls: { disable: true } },
};

export const Dark: Story = {
    render: TypographyTheme,
    args: { theme: 'dark' },
    parameters: { controls: { disable: true } },
};

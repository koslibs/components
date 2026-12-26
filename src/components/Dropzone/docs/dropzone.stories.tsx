import type { Meta, StoryObj } from '@koslibs/builder/storybook';

import { Dropzone } from '..';

import { DropzoneNarrow } from './dropzone-narrow';
import { DropzonePlayground } from './dropzone-playground';
import { DropzoneStates } from './dropzone-states';
import { DropzoneWithValidation } from './dropzone-with-validation';
import { DropzoneDocs } from './dropzone.docs';

const meta = {
    title: 'Components/Dropzone',
    component: Dropzone,
    tags: ['autodocs'],
    parameters: {
        layout: 'padded',
        docs: {
            page: DropzoneDocs,
            description: {
                component:
                    'Выберите файлы кнопкой, нажмите на свободную область или перетащите файлы с компьютера. Под зоной показан весь последний выбор без проверки файлов. Данные остаются в браузере.',
            },
        },
    },
    args: {
        title: 'Перетащите файлы сюда',
        hint: 'В диалоге показаны файлы TXT и CSV',
        buttonText: 'Выбрать файлы',
        accept: '.txt,.csv',
        multiple: true,
        disabled: false,
        error: '',
        dataTestId: 'dropzone',
    },
    argTypes: {
        title: { control: 'text' },
        hint: { control: 'text' },
        buttonText: { control: 'text' },
        accept: {
            control: 'text',
            description: 'Фильтр системного диалога. При переносе формат определяет приложение.',
        },
        multiple: {
            control: 'boolean',
            description:
                'Разрешить выбор нескольких файлов в диалоге. При переносе передаётся весь набор.',
        },
        disabled: { control: 'boolean' },
        disabledReason: { control: 'text', if: { arg: 'disabled', eq: true } },
        error: { control: 'text' },
        Icon: { control: false, description: 'Компонент SVG. По умолчанию UploadTrayIcon.' },
        onFiles: {
            action: 'onFiles',
            description: 'Получает все выбранные или перенесённые файлы в исходном порядке.',
        },
        getDragError: {
            control: false,
            description:
                'Возвращает подсказку для drag-reject по данным DataTransfer. См. WithValidation.',
        },
        ref: { table: { disable: true } },
    },
} satisfies Meta<typeof Dropzone>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { render: DropzonePlayground };

export const WithValidation: Story = {
    render: DropzoneWithValidation,
    parameters: { controls: { disable: true } },
};

export const States: Story = {
    render: DropzoneStates,
    parameters: { controls: { disable: true } },
};

export const Narrow: Story = {
    render: DropzoneNarrow,
    parameters: { controls: { disable: true } },
};

export const SingleFile: Story = {
    render: DropzonePlayground,
    args: {
        multiple: false,
        accept: 'image/*',
        hint: 'В диалоге можно выбрать одно изображение',
        title: 'Выберите изображение',
        buttonText: 'Выбрать изображение',
    },
};

export const Disabled: Story = { args: { disabled: true } };

export const Error: Story = {
    render: DropzonePlayground,
    args: { error: 'Файл больше 20 МБ. Выберите другой файл.' },
};

import type { ComponentProps } from 'react';

import { TypographyText } from '../../Typography/text';
import { DropzoneView } from '../dropzone-view';

import styles from './examples.module.css';

const exampleHint = 'TXT, CSV · до 20 МБ на файл · до 10 файлов';

const examples: (ComponentProps<typeof DropzoneView> & { label: string })[] = [
    { state: 'default', label: 'Ожидание' },
    { state: 'hover', label: 'Курсор над областью' },
    { state: 'focus', label: 'Фокус на кнопке' },
    { state: 'drag-active', label: 'Файлы над областью' },
    {
        state: 'drag-reject',
        label: 'Ошибка до отпускания файлов',
        errorMessage: 'Неподдерживаемый формат или превышен лимит',
    },
    {
        state: 'error',
        label: 'Ошибка после проверки',
        errorMessage: 'Файл больше 20 МБ. Выберите другой файл.',
    },
    { state: 'disabled', label: 'Добавление заблокировано' },
    {
        state: 'error',
        label: 'Часть файлов принята',
        title: 'Добавлено 3 из 5 файлов',
        errorMessage: 'report.exe — неверный формат, archive.csv — больше 20 МБ.',
    },
];

function handlePreview(node: HTMLDivElement | null) {
    if (node) {
        node.inert = true;
    }
}

export function DropzoneStates() {
    return (
        <div ref={handlePreview} className={styles.examples}>
            {examples.map(({ label, ...props }) => (
                <div key={label} className={styles.example}>
                    <div className={styles.caption}>
                        <TypographyText size={14} weight="semibold">
                            {props.state}
                        </TypographyText>
                        <TypographyText size={13} color="secondary">
                            {label}
                        </TypographyText>
                    </div>
                    <DropzoneView {...props} hint={exampleHint} />
                </div>
            ))}
        </div>
    );
}

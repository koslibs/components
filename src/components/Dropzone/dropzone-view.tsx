import { UploadTrayIcon } from '@koslibs/icons/UploadTrayIcon';
import cn from 'classnames';
import {
    forwardRef,
    type ComponentType,
    type HTMLAttributes,
    type Ref,
    type SVGProps,
} from 'react';

import { Button } from '../Button';
import { TypographyText } from '../Typography/text';

import styles from './index.module.css';

export type DropzoneContent = {
    /** Заголовок в покое. */
    title?: string;
    /** Форматы и ограничения, заданные приложением. */
    hint?: string;
    /** Текст кнопки выбора файлов. */
    buttonText?: string;
    /** Заголовок при переносе файлов. */
    dragActiveTitle?: string;
    /** Заголовок при недопустимом переносе. */
    dragRejectTitle?: string;
    /** Заголовок заблокированной зоны. */
    disabledTitle?: string;
    /** Причина блокировки. */
    disabledReason?: string;
    /** SVG-компонент значка размером 24 × 24 px. */
    Icon?: ComponentType<SVGProps<SVGSVGElement>>;
    className?: string;
    dataTestId?: string;
};

type DropzoneViewProps = DropzoneContent &
    Pick<
        HTMLAttributes<HTMLDivElement>,
        'children' | 'onDragEnter' | 'onDragOver' | 'onDragLeave' | 'onDrop' | 'onClick'
    > & {
        state: 'default' | 'hover' | 'focus' | 'drag-active' | 'drag-reject' | 'error' | 'disabled';
        errorMessage?: string;
        buttonRef?: Ref<HTMLButtonElement>;
    };

export const DropzoneView = forwardRef<HTMLDivElement, DropzoneViewProps>(
    (
        {
            state,
            title = 'Перетащите файлы сюда',
            hint,
            buttonText = 'Выбрать файлы',
            Icon = UploadTrayIcon,
            dragActiveTitle = 'Отпустите файлы для добавления',
            dragRejectTitle = 'Эти файлы не подходят',
            disabledTitle = 'Добавление файлов недоступно',
            disabledReason = 'Дождитесь завершения текущей операции',
            errorMessage,
            buttonRef,
            className,
            dataTestId,
            children,
            ...events
        },
        ref
    ) => {
        const [heading, description] = {
            default: [title, hint],
            hover: [title, hint],
            focus: [title, hint],
            'drag-active': [dragActiveTitle, hint],
            'drag-reject': [dragRejectTitle, errorMessage],
            error: [title, errorMessage],
            disabled: [disabledTitle, disabledReason],
        }[state];

        return (
            <div
                {...events}
                ref={ref}
                className={cn(styles.component, styles[state], className)}
                data-test-id={dataTestId}
            >
                <svg className={styles.frame} width="100%" height="100%" focusable="false">
                    <rect
                        x="0.5"
                        y="0.5"
                        rx="7.5"
                        fill="none"
                        stroke="currentColor"
                        strokeDasharray="6 4"
                    />
                </svg>
                <Icon className={styles.icon} width={24} height={24} />
                <TypographyText size={14} weight="bold" className={styles.title}>
                    {heading}
                </TypographyText>
                {description && (
                    <TypographyText size={13} className={styles.hint}>
                        {description}
                    </TypographyText>
                )}
                <Button
                    ref={buttonRef}
                    size={40}
                    disabled={state === 'disabled'}
                    className={styles.button}
                    dataTestId={dataTestId ? `${dataTestId}-button` : undefined}
                >
                    {buttonText}
                </Button>
                {children}
            </div>
        );
    }
);

DropzoneView.displayName = 'DropzoneView';

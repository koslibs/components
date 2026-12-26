import cn from 'classnames';
import { forwardRef, type ButtonHTMLAttributes, type ComponentType, type SVGProps } from 'react';

import type { ButtonProps } from '../Button';
import { Spinner } from '../Spinner';

import '../Button/vars.css';
import './vars.css';

import buttonColors from '../Button/colors.module.css';
import styles from './index.module.css';

const iconSizes = { 24: 16, 28: 18, 32: 18, 40: 20, 48: 24, 56: 24, 64: 28, 72: 32 } as const;

type Appearance =
    | { view?: ButtonProps['view']; tone?: never; selected?: never }
    | {
          view: 'status';
          tone: 'positive' | 'negative' | 'info' | 'neutral' | 'purple' | 'teal' | 'sand';
          selected?: never;
      }
    | { view: 'status'; tone: 'attention'; selected?: boolean };

export type IconButtonProps = Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    'children' | 'dangerouslySetInnerHTML'
> &
    Appearance & {
        /** Компонент SVG-иконки. Размер задаёт кнопка. */
        Icon: ComponentType<SVGProps<SVGSVGElement>>;

        /** Сторона кнопки в пикселях. По умолчанию 40. */
        size?: keyof typeof iconSizes;

        /** Скруглённый квадрат или круг. По умолчанию rectangular. */
        shape?: ButtonProps['shape'];

        /** Заменяет иконку спиннером и блокирует повторное нажатие. */
        loading?: boolean;

        /** Идентификатор кнопки для тестов. */
        dataTestId?: string;
    };

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
    (
        {
            Icon,
            size = 40,
            view = 'primary',
            tone,
            selected,
            shape = 'rectangular',
            loading = false,
            disabled,
            type = 'button',
            className,
            dataTestId,
            ...props
        },
        ref
    ) => {
        const iconSize = iconSizes[size];

        return (
            <button
                {...props}
                ref={ref}
                type={type}
                disabled={disabled || loading}
                className={cn(
                    styles.component,
                    styles[`size-${size}`],
                    styles[shape],
                    buttonColors.component,
                    view === 'status' ? styles.status : buttonColors[view],
                    tone && styles[tone],
                    {
                        [styles.selected]: selected,
                        [buttonColors.loading]: loading,
                    },
                    className
                )}
                data-test-id={dataTestId}
            >
                {loading ? (
                    <Spinner
                        visible
                        className={cn(styles.loader, buttonColors.loader)}
                        style={{
                            minWidth: iconSize,
                            maxWidth: iconSize,
                            minHeight: iconSize,
                            maxHeight: iconSize,
                        }}
                        dataTestId={dataTestId ? `${dataTestId}-loader` : undefined}
                    />
                ) : (
                    <Icon width={iconSize} height={iconSize} />
                )}
            </button>
        );
    }
);

IconButton.displayName = 'IconButton';

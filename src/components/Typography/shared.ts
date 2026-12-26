import cn from 'classnames';
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';

// Import globally so Vite keeps the theme selectors out of the CSS module scope.
import '../../styles/theme.css';

import colorStyles from './colors.module.css';
import styles from './index.module.css';
import presetStyles from './preset.module.css';

export type TypographyWeight = 'regular' | 'medium' | 'semibold' | 'bold';
export type TypographyColor =
    | 'inherit'
    | 'primary'
    | 'secondary'
    | 'tertiary'
    | 'disabled'
    | 'link'
    | 'attention'
    | 'positive'
    | 'negative';

export type BaseProps = Omit<
    HTMLAttributes<HTMLElement>,
    'color' | 'children' | 'className' | 'style'
> & {
    /**
     * Содержимое текста или заголовка.
     */
    children?: ReactNode;

    /**
     * Дополнительный CSS-класс корневого элемента.
     */
    className?: string;

    /**
     * Инлайн-стили корневого элемента.
     */
    style?: CSSProperties;

    /**
     * Цвет текста. По умолчанию наследуется от родителя.
     */
    color?: TypographyColor;

    /**
     * Контрастный вариант выбранного цвета в текущей теме. На inherit не влияет.
     */
    inverse?: boolean;

    /**
     * Менять цвет при наведении и нажатии. У inherit и disabled состояний нет.
     */
    interactive?: boolean;

    /**
     * Толщина шрифта.
     */
    weight?: TypographyWeight;

    /**
     * Преобразовать текст в верхний регистр.
     */
    caps?: boolean;

    /**
     * Сделать цифры одинаковой ширины для таблиц и показателей.
     */
    monospaceNumbers?: boolean;

    /**
     * Ограничить число видимых строк, сохранив полный текст в DOM.
     */
    rowLimit?: 1 | 2 | 3;

    /**
     * Идентификатор для автоматизированных тестов.
     */
    dataTestId?: string;
};

export const getClassName = ({
    size,
    weight,
    color = 'inherit',
    inverse = false,
    interactive = false,
    caps,
    monospaceNumbers,
    rowLimit,
    className,
}: BaseProps & { size: number }) =>
    cn(
        styles.component,
        presetStyles[`size-${size}`],
        weight && styles[`weight-${weight}`],
        colorStyles[inverse && color !== 'inherit' ? `${color}-inverse` : color],
        interactive && color !== 'inherit' && color !== 'disabled' && colorStyles.interactive,
        {
            [styles.caps]: caps,
            [styles.monospaceNumbers]: monospaceNumbers,
            [styles[`rowLimit${rowLimit}`]]: rowLimit,
        },
        className
    );

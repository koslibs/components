import { createElement, forwardRef } from 'react';

import { getClassName, type BaseProps } from './shared';

export type TitleProps = BaseProps & {
    /**
     * Размер шрифта в пикселях.
     * @default 28
     */
    size?: 13 | 14 | 16 | 20 | 24 | 28 | 32;

    /**
     * Уровень заголовка выбирается независимо от визуального размера.
     */
    tag: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div';
};

type TitleElement = HTMLHeadingElement | HTMLDivElement;

export const TypographyTitle = forwardRef<TitleElement, TitleProps>(
    (
        {
            size = 28,
            tag,
            weight = 'bold',
            color,
            inverse,
            interactive,
            caps = false,
            monospaceNumbers = false,
            rowLimit,
            className,
            dataTestId,
            children,
            ...restProps
        },
        ref
    ) =>
        createElement(
            tag,
            {
                ...restProps,
                ref,
                className: getClassName({
                    size,
                    weight,
                    color,
                    inverse,
                    interactive,
                    caps,
                    monospaceNumbers,
                    rowLimit,
                    className,
                }),
                'data-test-id': dataTestId,
            },
            children
        )
);

TypographyTitle.displayName = 'TypographyTitle';

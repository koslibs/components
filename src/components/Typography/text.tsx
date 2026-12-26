import { createElement, forwardRef } from 'react';

import { getClassName, type BaseProps } from './shared';

export type TextProps = BaseProps & {
    /**
     * Размер шрифта в пикселях.
     * @default 13
     */
    size?: 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 18 | 20;

    /**
     * HTML-тег, определяющий семантику текста.
     * @default span
     */
    tag?: 'span' | 'p' | 'div' | 'li';
};

type TextElement = HTMLSpanElement | HTMLParagraphElement | HTMLDivElement | HTMLLIElement;

export const TypographyText = forwardRef<TextElement, TextProps>(
    (
        {
            size = 13,
            tag = 'span',
            weight = 'regular',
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

TypographyText.displayName = 'TypographyText';

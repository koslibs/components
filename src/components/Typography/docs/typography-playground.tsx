import cn from 'classnames';

import { TypographyText, type TextProps } from '../text';

import styles from './typography-theme.module.css';

export type TypographyPlaygroundProps = TextProps & {
    theme?: 'light' | 'dark';
};

export function TypographyPlayground({ theme, ...props }: TypographyPlaygroundProps) {
    return (
        <div
            className={cn(
                theme && `koslibs-${theme}`,
                styles.playground,
                styles.surface,
                props.inverse && styles.inverse
            )}
        >
            <TypographyText {...props} />
        </div>
    );
}

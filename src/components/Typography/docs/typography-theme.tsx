import cn from 'classnames';

import { colorVar } from '../../../tokens';
import { TypographyText } from '../text';
import { TypographyTitle } from '../title';

import { roleSamples } from './role-samples';

import styles from './typography-theme.module.css';

type TypographyThemeProps = {
    theme?: 'light' | 'dark';
};

export function TypographyTheme({ theme = 'light' }: TypographyThemeProps) {
    return (
        <section className={cn(`koslibs-${theme}`, styles.theme)}>
            <div className={styles.summary}>
                <TypographyText size={12} color="secondary" weight="medium" caps>
                    {theme}
                </TypographyText>
                <TypographyTitle tag="h3" color="primary">
                    Poker results
                </TypographyTitle>
                <div className={styles.meta}>
                    <TypographyText color="secondary" monospaceNumbers>
                        12 480 рук
                    </TypographyText>
                    <TypographyText color="tertiary">Обновлено 5 минут назад</TypographyText>
                </div>
            </div>
            <div className={styles.palettes}>
                {[false, true].map((inverse) => (
                    <div
                        className={cn(styles.surface, inverse && styles.inverse)}
                        key={String(inverse)}
                    >
                        <TypographyTitle tag="h4" size={16} color="primary" inverse={inverse}>
                            {inverse ? 'Inverse' : 'Обычный текст'}
                        </TypographyTitle>
                        <div className={styles.row}>
                            {['Роль', 'Покой', 'Hover', 'Active'].map((label) => (
                                <TypographyText
                                    key={label}
                                    color="secondary"
                                    inverse={inverse}
                                    size={11}
                                >
                                    {label}
                                </TypographyText>
                            ))}
                        </div>
                        {roleSamples.map(([color, sample]) => {
                            const suffix = inverse ? '-inverse' : '';
                            const token = `typography-color-${color}${suffix}` as const;
                            const states =
                                color === 'disabled'
                                    ? []
                                    : ([
                                          `typography-color-${color}${suffix}-hover`,
                                          `typography-color-${color}${suffix}-active`,
                                      ] as const);

                            return (
                                <div key={color} className={styles.row}>
                                    <div className={styles.label}>
                                        <TypographyText
                                            color={color}
                                            inverse={inverse}
                                            weight="medium"
                                            interactive={color !== 'disabled'}
                                        >
                                            {sample}
                                        </TypographyText>
                                        <TypographyText
                                            color="secondary"
                                            inverse={inverse}
                                            size={11}
                                        >
                                            {color}
                                        </TypographyText>
                                    </div>
                                    {[token, ...states].map((name) => (
                                        <span
                                            key={name}
                                            className={styles.swatch}
                                            style={{ backgroundColor: colorVar(name) }}
                                            title={`--${name}`}
                                        />
                                    ))}
                                </div>
                            );
                        })}
                    </div>
                ))}
            </div>
        </section>
    );
}

import cn from 'classnames';

import { TypographyText } from '../../Typography/text';

import { Switch, type SwitchProps } from '..';

import styles from './examples.module.css';

type SwitchSettingExampleProps = Pick<SwitchProps, 'defaultChecked' | 'disabled'>;

export function SwitchSettingExample({ defaultChecked, disabled }: SwitchSettingExampleProps) {
    return (
        <div className={styles.setting}>
            <label className={cn(styles.row, disabled && styles.disabled)}>
                <TypographyText size={14} color="primary" className={styles.label}>
                    Hide hands without actions
                </TypographyText>
                <Switch defaultChecked={defaultChecked} disabled={disabled} />
            </label>
            <TypographyText size={13} color="secondary">
                Hide preflop folds with no other Hero actions. Blinds and antes alone do not count.
            </TypographyText>
        </div>
    );
}

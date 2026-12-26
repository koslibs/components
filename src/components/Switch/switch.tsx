import cn from 'classnames';
import { forwardRef, type InputHTMLAttributes } from 'react';

import '../../styles/variables.css';

import styles from './index.module.css';

export type SwitchProps = Omit<
    InputHTMLAttributes<HTMLInputElement>,
    'children' | 'type' | 'role' | 'size' | 'readOnly'
> & {
    /** Идентификатор переключателя для тестов. */
    dataTestId?: string;
};

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
    ({ className, style, dataTestId, ...inputProps }, ref) => (
        <span className={cn(styles.component, className)} style={style}>
            <input
                {...inputProps}
                ref={ref}
                type="checkbox"
                role="switch"
                className={styles.input}
                data-test-id={dataTestId}
            />
            <span className={styles.track} />
        </span>
    )
);

Switch.displayName = 'Switch';

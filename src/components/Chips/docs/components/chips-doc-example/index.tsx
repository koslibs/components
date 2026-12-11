import type { ReactNode } from 'react';

import { TypographyText } from '../../../../Typography/text';

import styles from './index.module.css';

type ChipsDocExampleProps = { title: string; children: ReactNode };

export function ChipsDocExample({ title, children }: ChipsDocExampleProps) {
    return (
        <div className={styles.component}>
            <TypographyText size={14}>{title}</TypographyText>
            {children}
        </div>
    );
}

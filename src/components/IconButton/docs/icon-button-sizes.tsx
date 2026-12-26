import { ChevronRightIcon, PlusIcon } from '@koslibs/icons';

import { TypographyText } from '../../Typography/text';

import { IconButton } from '..';

import styles from './examples.module.css';

export const sizes = [24, 28, 32, 40, 48, 56, 64, 72] as const;

export function IconButtonSizes() {
    return (
        <div className={styles.sizes}>
            {sizes.map((size) => (
                <div key={size} className={styles.size}>
                    <TypographyText size={13} color="secondary">
                        {size} px
                    </TypographyText>
                    <IconButton Icon={PlusIcon} size={size} title="Добавить" />
                    <IconButton
                        Icon={ChevronRightIcon}
                        size={size}
                        title="Следующая раздача"
                        shape="rounded"
                        view="secondary"
                    />
                </div>
            ))}
        </div>
    );
}

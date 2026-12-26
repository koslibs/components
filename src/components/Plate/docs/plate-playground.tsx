import { useState } from 'react';

import { Button } from '../../Button';

import { Plate, type PlateProps } from '..';

import styles from './examples.module.css';

export function PlatePlayground({ onClose, ...props }: PlateProps) {
    const [closed, setClosed] = useState(false);

    const handleClose = () => {
        setClosed(true);
        onClose?.();
    };

    const handleRestore = () => {
        setClosed(false);
    };

    return (
        <div className={styles.stack}>
            {closed ? (
                <Button size={32} view="secondary" onClick={handleRestore}>
                    Показать снова
                </Button>
            ) : (
                <Plate key={String(props.defaultFolded)} {...props} onClose={handleClose} />
            )}
        </div>
    );
}

import { useState } from 'react';

import { Button } from '../../Button';

import { Plate } from '..';

import styles from './examples.module.css';

export function PlateControls() {
    const [folded, setFolded] = useState(false);
    const [closed, setClosed] = useState(false);

    const handleToggle = (nextFolded: boolean) => {
        setFolded(nextFolded);
    };

    const handleClose = () => {
        setClosed(true);
    };

    const handleRestore = () => {
        setClosed(false);
    };

    return (
        <div className={styles.controls}>
            <Plate title="Как учитываются курсы валют" foldable defaultFolded>
                Финансовые результаты используют сохранённые курсы на дату турнира. Обновление
                текущих курсов не меняет историю.
            </Plate>
            <Plate
                title="Как учитываются курсы валют"
                foldable
                folded={folded}
                onToggle={handleToggle}
            >
                Финансовые результаты используют сохранённые курсы на дату турнира. Обновление
                текущих курсов не меняет историю.
            </Plate>
            {closed ? (
                <Button size={32} view="secondary" onClick={handleRestore}>
                    Показать снова
                </Button>
            ) : (
                <Plate view="positive" title="Профиль обновлён" hasCloser onClose={handleClose}>
                    Изменения сохранены.
                </Plate>
            )}
        </div>
    );
}

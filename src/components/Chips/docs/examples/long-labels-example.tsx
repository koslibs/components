import { Chip, Chips, type ChipsSingleProps } from '../..';

import styles from './long-labels-example.module.css';

type LongLabelsExampleProps = Pick<ChipsSingleProps, 'view'>;

export function LongLabelsExample({ view }: LongLabelsExampleProps) {
    return (
        <div className={styles.component}>
            <Chips view={view} defaultValue="long">
                <Chip value="short">Короткая метка</Chip>
                <Chip value="long">Полная длинная подпись без сокращения многоточием</Chip>
                <Chip value="unbroken">
                    ОченьДлинноеСловоБезПробеловДляПроверкиУзкогоКонтейнера
                </Chip>
            </Chips>
        </div>
    );
}

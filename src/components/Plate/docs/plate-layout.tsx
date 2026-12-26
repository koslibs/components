import { FlagIcon, TickIcon } from '@koslibs/icons';

import { Plate } from '..';

import styles from './examples.module.css';

const limits = [1, 2, 3] as const;

export function PlateLayout() {
    return (
        <div className={styles.layout}>
            <div className={styles.pair}>
                <Plate title="Информация о выбранном периоде" />
                <Plate title="Информация о выбранном периоде" border={false} />
                <Plate title="Информация о выбранном периоде" rounded={false} />
                <Plate title="Информация о выбранном периоде" rounded={false} border={false} />
            </div>
            <div className={styles.grid}>
                <Plate title="Изменения сохранены" view="positive" leftAddons={<TickIcon />} />
                <Plate>Результаты рассчитаны по выбранному периоду.</Plate>
                <Plate title="Используются сохранённые курсы" titleView="light" />
            </div>
            <div className={styles.grid}>
                {limits.map((rowLimit) => (
                    <Plate key={rowLimit} title="Дополнительные сведения" rowLimit={rowLimit}>
                        Этот текст содержит второстепенное пояснение к результатам. Полное описание
                        доступно по отдельному действию. Ограничение строк сохраняет место для
                        основного содержимого.
                    </Plate>
                ))}
            </div>
            <Plate view="custom" title="Дополнительная информация" border={false} shadow>
                В обычном потоке страницы тень выключена. При необходимости используйте свойство
                shadow.
            </Plate>
            <Plate
                view="custom"
                title="Личная подборка"
                background="var(--status-color-purple-background)"
                borderColor="var(--status-color-purple-foreground)"
                leftAddons={<FlagIcon />}
            >
                Выберите сохранённую подборку, чтобы вернуться к отмеченным раздачам.
            </Plate>
        </div>
    );
}

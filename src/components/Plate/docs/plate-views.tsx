import { CloseCircleIcon, DangerTriangleIcon, FlagIcon, NoteIcon, TickIcon } from '@koslibs/icons';

import { Plate } from '..';

import styles from './examples.module.css';

export function PlateViews() {
    return (
        <div className={styles.stack}>
            <Plate title="Заметка к раздаче" contentColor="secondary" leftAddons={<NoteIcon />}>
                Последнее изменение сегодня в 14:30
            </Plate>
            <Plate view="positive" title="Импорт завершён" leftAddons={<TickIcon />}>
                Добавлено 248 турниров. Статистика обновлена.
            </Plate>
            <Plate
                view="negative"
                title="Не удалось обновить курсы"
                leftAddons={<CloseCircleIcon />}
            >
                Показаны сохранённые значения. Повторите попытку.
            </Plate>
            <Plate
                view="attention"
                title="Финансовые данные неполные"
                leftAddons={<DangerTriangleIcon />}
            >
                8 турниров исключены из расчёта прибыли и ROI.
            </Plate>
            <Plate view="custom" title="Отмеченные раздачи" leftAddons={<FlagIcon />}>
                Откройте список Hands и включите фильтр For review.
            </Plate>
        </div>
    );
}

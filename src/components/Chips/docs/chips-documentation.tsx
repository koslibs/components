import {
    Controls,
    Description,
    Primary,
    Source,
    Unstyled,
} from '@koslibs/builder/storybook/blocks';

import { TypographyText } from '../../Typography/text';
import { TypographyTitle } from '../../Typography/title';

import { Chips } from '..';

import { ChipsDocExample } from './components/chips-doc-example';
import { DisabledChipsExample } from './examples/disabled-chips-example';
import { DisabledSelectedDateExample } from './examples/disabled-selected-date-example';
import { LongLabelsExample } from './examples/long-labels-example';
import { PeriodExample } from './examples/period-example';
import { PositionChips } from './examples/position-chips';
import { SingleDateExample } from './examples/single-date-example';

import styles from './examples.module.css';

const positions = ['All', 'CO', 'BTN', 'SB', 'BB'];

const singleExample = `import { useState } from 'react';
import { Chips, Chip, type ChipsSingleProps } from '@koslibs/components/Chips';

function PeriodExample() {
    const [value, setValue] = useState<string | null>('all');

    const handleChange: NonNullable<ChipsSingleProps['onChange']> = (_, { value }) => setValue(value);

    return (
        <Chips value={value} onChange={handleChange}>
            <Chip value="all">All</Chip>
            <Chip value="week">Week</Chip>
            <Chip type="date-range">Custom range</Chip>
        </Chips>
    );
}`;

const multipleExample = `import { useState } from 'react';
import { Chips, Chip, type ChipsMultipleProps } from '@koslibs/components/Chips';

function PositionsExample() {
    const [value, setValue] = useState<string[]>(['co']);

    const handleChange: NonNullable<ChipsMultipleProps['onChange']> = (_, { value }) => setValue(value);

    return (
        <Chips multiselect value={value} onChange={handleChange}>
            <Chip value="all">All</Chip>
            <Chip value="co">CO</Chip>
            <Chip value="btn">BTN</Chip>
        </Chips>
    );
}`;

const viewExample = `<Chips view="secondary" defaultValue="month">
    <Chip value="all">All</Chip>
    <Chip value="week">Week</Chip>
    <Chip value="month">Month</Chip>
    <Chip type="date-range">Custom range</Chip>
</Chips>`;

const migrationExample = `// 1.x
<Chips items={options} multiselect value={value} onChange={handleChange} />

// 2.x
<Chips multiselect value={value} onChange={handleChange}>
    {options.map(({ value, label, disabled }) => (
        <Chip key={value} value={value} disabled={disabled}>{label}</Chip>
    ))}
</Chips>`;

export function ChipsDocumentation() {
    return (
        <>
            <Description />
            <TypographyText tag="p" size={14}>
                Группа компактных вариантов выбора. Подпись группы размещается снаружи в приложении.
                У обычного Chip уникальный value и строковая подпись. Chip можно размещать во
                вложенных компонентах и фрагментах внутри Chips.
            </TypographyText>
            <Primary />
            <TypographyTitle tag="h2" size={20}>
                Виды оформления
            </TypographyTitle>
            <TypographyText tag="p" size={14}>
                view задаётся у Chips для всей группы, включая календарный чип. По умолчанию primary
                выделяет выбранные значения жёлтым; secondary использует нейтральную заливку.
                Размеры и правила выбора одинаковы в обоих видах. Смена view сохраняет выбор и
                открытый черновик календаря.
            </TypographyText>
            <Source code={viewExample} language="tsx" />
            <Unstyled>
                <div className={styles.examples}>
                    <ChipsDocExample title="primary — акцентный">
                        <PeriodExample view="primary" />
                    </ChipsDocExample>
                    <ChipsDocExample title="secondary — нейтральный">
                        <PeriodExample view="secondary" />
                    </ChipsDocExample>
                </div>
            </Unstyled>
            <TypographyTitle tag="h2" size={20}>
                Одиночный выбор и календарь
            </TypographyTitle>
            <Source code={singleExample} language="tsx" />
            <TypographyText tag="p" size={14}>
                В одиночном режиме value/defaultValue — string или null. Повторный клик сохраняет
                выбор. Обработчик ChipsSingleProps.onChange получает событие изменения input или
                кнопки Apply и {'{ value, label }'}. Сохраняйте value. Подпись вычисляет библиотека.
            </TypographyText>
            <TypographyText tag="p" size={14}>
                type="date-single" выбирает дату, type="date-range" — включительный диапазон.
                Применённое значение хранится в Chips.value/defaultValue в формате YYYY-MM-DD или
                YYYY-MM-DD/YYYY-MM-DD. Подписи en-GB, например 8 Dec 2026, 8 – 21 Dec 2026 и 28 Dec
                2025 – 8 Jan 2026. Однодневный диапазон хранит обе границы и показывает одну дату.
            </TypographyText>
            <TypographyText tag="p" size={14}>
                До Apply выделенным остаётся применённый пресет или дата. Cancel, Escape, закрытие
                снаружи, закрытие через триггер и disabled отбрасывают черновик. Если value
                изменился снаружи, открытый календарь показывает новое значение. Apply вызывает
                onChange только при изменении выбора. Внутри Modal/Sidepanel задайте
                Chip.getPortalContainer.
            </TypographyText>
            <TypographyText tag="p" size={14}>
                Календарные чипы используются в одиночном режиме, по одному в группе. Не используйте
                в обычных Chip.value корректные строки дат выбранного календарного режима.
                Неизвестный или некорректный внешний value ничего не выделяет и не исправляется
                автоматически.
            </TypographyText>
            <TypographyTitle tag="h2" size={20}>
                Множественный выбор
            </TypographyTitle>
            <Source code={multipleExample} language="tsx" />
            <TypographyText tag="p" size={14}>
                multiselect включает checkbox для обычных Chip. value/defaultValue — массив строк;
                повторный клик снимает выбор. Обработчик ChipsMultipleProps.onChange получает
                событие checkbox и {'{ value }'}. All остаётся обычным чипом, который можно выбрать
                вместе с другими. Выбранные значения сохраняют порядок, дубликаты удаляются.
                Значения временно скрытых и недоступных чипов сохраняются.
            </TypographyText>
            <Controls />
            <TypographyTitle tag="h2" size={20}>
                Примеры
            </TypographyTitle>
            <Unstyled>
                <div className={styles.examples}>
                    <ChipsDocExample title="Single select">
                        <Chips defaultValue="btn">
                            <PositionChips positions={positions} />
                        </Chips>
                    </ChipsDocExample>
                    <ChipsDocExample title="Multiselect">
                        <Chips multiselect defaultValue={['co', 'btn']}>
                            <PositionChips positions={positions} />
                        </Chips>
                    </ChipsDocExample>
                    <ChipsDocExample title="All — обычный пункт">
                        <Chips multiselect defaultValue={['all', 'co']}>
                            <PositionChips positions={positions} />
                        </Chips>
                    </ChipsDocExample>
                    <ChipsDocExample title="Одна дата">
                        <SingleDateExample />
                    </ChipsDocExample>
                    <ChipsDocExample title="Недоступная выбранная дата">
                        <DisabledSelectedDateExample />
                    </ChipsDocExample>
                    <ChipsDocExample title="Недоступный выбранный чип">
                        <DisabledChipsExample />
                    </ChipsDocExample>
                    <ChipsDocExample title="Перенос и полные подписи">
                        <LongLabelsExample />
                    </ChipsDocExample>
                </div>
            </Unstyled>
            <TypographyTitle tag="h2" size={20}>
                Управление и формы
            </TypographyTitle>
            <TypographyText tag="p" size={14}>
                Управляемый value обновляет родитель; defaultValue задаёт начальное состояние.
                disabled блокирует всю группу, Chip.disabled — отдельный чип. Группа использует
                fieldset, radio в single и checkbox в multiselect. Используйте value/onChange, чтобы
                связать выбор с состоянием формы. Для сброса выбора обновите управляемый value в
                обработчике onReset формы.
            </TypographyText>
            <TypographyTitle tag="h2" size={20}>
                Оформление
            </TypographyTitle>
            <TypographyText tag="p" size={14}>
                Высота 32px, отступы 6/12px, Inter Regular 14/20, скругление 99px, gap 8px. Default,
                hover, active и disabled независимы от выбора. Переходы цвета длятся 100ms и
                отключаются при prefers-reduced-motion. Длинные подписи сохраняются целиком; для
                настройки используйте CSS-переменные --chips-*. Для выбранных чипов secondary
                доступны --chips-secondary-selected-background,
                --chips-secondary-selected-hover-background,
                --chips-secondary-selected-active-background и
                --chips-secondary-disabled-selected-background.
            </TypographyText>
            <TypographyTitle tag="h2" size={20}>
                Миграция на 2.0
            </TypographyTitle>
            <TypographyText tag="p" size={14}>
                Вместо items передавайте дочерние Chip. Типы ChipsItem и ChipsChangePayload удалены.
                Тип обработчика берите из ChipsSingleProps или ChipsMultipleProps. Проп form удалён.
                Передавайте выбранные значения в форму через состояние приложения.
            </TypographyText>
            <Source code={migrationExample} language="tsx" />
        </>
    );
}

import cn from 'classnames';
import { useContext, type ChangeEvent } from 'react';

import type { PopoverProps } from '../Popover';
import { TypographyText } from '../Typography/text';

import { CalendarChip } from './calendar-chip';
import { ChipsContext } from './chips-context';

import styles from './index.module.css';

type ChipCommonProps = {
    /** Подпись чипа; у календарного чипа заменяется применённой датой или диапазоном. */
    children: string;

    /**
     * Блокирует конкретный чип, сохраняя его выбранное состояние.
     * @default false
     */
    disabled?: boolean;

    /** Дополнительный CSS-класс чипа. */
    className?: string;

    /** Идентификатор чипа для тестов. */
    dataTestId?: string;
};

export type ChipDefaultProps = ChipCommonProps & {
    /**
     * Обычный вариант выбора.
     * @default 'default'
     */
    type?: 'default';

    /** Уникальное машинное значение чипа. */
    value: string;

    /** Контейнер портала доступен только календарным чипам. */
    getPortalContainer?: never;
};

/** Чип для выбора одной даты или включительного диапазона. */
export type ChipDateProps = ChipCommonProps &
    ({ type: 'date-single' } | { type: 'date-range' }) & {
        /** Календарное значение задаётся через Chips.value/defaultValue. */
        value?: never;

        /** Контейнер портала календаря внутри Modal/Sidepanel, как у Datepicker. */
        getPortalContainer?: PopoverProps['getPortalContainer'];
    };

export type ChipProps = ChipDefaultProps | ChipDateProps;

export function Chip(props: ChipProps) {
    const group = useContext(ChipsContext);

    if (!group) {
        throw new Error('Chip must be rendered inside Chips.');
    }

    if (props.type === 'date-single' || props.type === 'date-range') {
        if (group.multiselect) {
            throw new Error('Date chips support single selection only.');
        }

        return <CalendarChip {...props} group={group} />;
    }

    const { value, children, disabled, className, dataTestId } = props;

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        if (!disabled) {
            group.select(event, { value, label: children });
        }
    };

    return (
        <label className={styles.item}>
            <input
                type={group.multiselect ? 'checkbox' : 'radio'}
                name={group.name}
                form={group.name}
                value={value}
                checked={group.multiselect ? group.value.includes(value) : group.value === value}
                disabled={group.disabled || disabled}
                onChange={handleChange}
                className={styles.input}
                data-test-id={dataTestId ?? group.getId(value)}
            />
            <TypographyText size={14} className={cn(styles.chip, group.itemClassName, className)}>
                {children}
            </TypographyText>
        </label>
    );
}

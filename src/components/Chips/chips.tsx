import cn from 'classnames';
import {
    forwardRef,
    useId,
    type ChangeEvent,
    type FieldsetHTMLAttributes,
    type ReactNode,
} from 'react';

import { useDataTestId } from '../../hooks/use-data-test-id';

import { ChipsContext, type ChipsContextValue } from './chips-context';
import { useChipsState } from './hooks/use-chips-state';
import type {
    ChipsSingleChangeEvent,
    ChipsSingleChangePayload,
    ChipsMultipleChangePayload,
} from './types';

import styles from './index.module.css';

type CommonProps = Omit<
    FieldsetHTMLAttributes<HTMLFieldSetElement>,
    'onChange' | 'defaultValue' | 'children' | 'name' | 'disabled' | 'form'
> & {
    /** Дочерние Chip, в том числе во вложенных компонентах и обёртках. */
    children: ReactNode;

    /**
     * Оформление всей группы: жёлтый акцент или нейтральная заливка выбранных чипов.
     * @default 'primary'
     */
    view?: 'primary' | 'secondary';

    /**
     * Блокирует все чипы, сохраняя выбор.
     * @default false
     */
    disabled?: boolean;

    /** Дополнительный CSS-класс списка чипов. */
    listClassName?: string;

    /** Дополнительный CSS-класс каждого чипа. */
    itemClassName?: string;

    /** Идентификатор группы для тестов; чипы получают суффикс с их value. */
    dataTestId?: string;
};

export type ChipsSingleProps = CommonProps & {
    /**
     * Одиночный выбор. Повторное нажатие сохраняет выбор.
     * @default false
     */
    multiselect?: false;

    /** Управляемое значение; null означает пустой выбор. */
    value?: string | null;

    /**
     * Начальное значение неуправляемой группы.
     * @default null
     */
    defaultValue?: string | null;

    /** Пользовательский выбор: событие input или Apply и применённые value/label. */
    onChange?: (event: ChipsSingleChangeEvent, payload: ChipsSingleChangePayload) => void;
};

export type ChipsMultipleProps = CommonProps & {
    /** Независимый выбор нескольких обычных Chip. Календарные чипы требуют одиночного режима. */
    multiselect: true;

    /** Управляемый массив выбранных значений. */
    value?: readonly string[];

    /**
     * Начальный массив значений неуправляемой группы.
     * @default []
     */
    defaultValue?: readonly string[];

    /** Пользовательское изменение набора: событие checkbox и выбранные значения. */
    onChange?: (event: ChangeEvent<HTMLInputElement>, payload: ChipsMultipleChangePayload) => void;
};

export type ChipsProps = ChipsSingleProps | ChipsMultipleProps;

export const Chips = forwardRef<HTMLFieldSetElement, ChipsProps>((props, ref) => {
    const {
        multiselect: _multiselect,
        value: _value,
        defaultValue: _defaultValue,
        onChange: _onChange,
        disabled = false,
        view = 'primary',
        children,
        className,
        listClassName,
        itemClassName,
        dataTestId,
        ...restProps
    } = props;

    const selection = useChipsState(props);
    const getId = useDataTestId(dataTestId);

    const name = useId();

    const context: ChipsContextValue = {
        name,
        disabled,
        itemClassName: cn(view === 'secondary' && styles.secondary, itemClassName),
        getId,
        ...selection,
    };

    return (
        <fieldset
            {...restProps}
            ref={ref}
            disabled={disabled}
            className={cn(styles.component, className)}
            data-test-id={dataTestId}
        >
            <ChipsContext.Provider value={context}>
                <div className={cn(styles.list, listClassName)}>{children}</div>
            </ChipsContext.Provider>
        </fieldset>
    );
});

Chips.displayName = 'Chips';

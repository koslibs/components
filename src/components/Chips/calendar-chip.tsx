import cn from 'classnames';
import { useEffect, useRef, useState, type MouseEvent } from 'react';

import { useDataTestId } from '../../hooks/use-data-test-id';
import { DatepickerPopover } from '../Datepicker/datepicker-popover';
import type {
    DatepickerChangePayload,
    DatepickerRange,
    DatepickerValueProps,
} from '../Datepicker/types';
import { TypographyText } from '../Typography/text';

import type { ChipDateProps } from './chip';
import type { ChipsSingleContextValue } from './chips-context';
import { dateChipValue } from './utils/date-chip-value';

import styles from './index.module.css';

type CalendarChipProps = ChipDateProps & { group: ChipsSingleContextValue };

export function CalendarChip({
    type,
    children,
    disabled: chipDisabled = false,
    className,
    dataTestId,
    getPortalContainer,
    group,
}: CalendarChipProps) {
    const mode = type === 'date-range' ? 'range' : 'single';

    const disabled = group.disabled || chipDisabled;

    const selection = dateChipValue(group.value, mode);

    const testId = dataTestId ?? group.getId('date');

    const getId = useDataTestId(testId);

    const [open, setOpen] = useState(false);

    const anchorRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (disabled) {
            setOpen(false);
        }
    }, [disabled]);

    const handleClose = () => setOpen(false);

    const handleCancel = () => {
        handleClose();
        anchorRef.current?.focus();
    };

    const handleToggle = () => {
        if (!disabled) {
            setOpen((current) => !current);
        }
    };

    const handleApply = (
        event: MouseEvent<HTMLButtonElement>,
        { value }: DatepickerChangePayload<string | DatepickerRange | null>
    ) => {
        if (disabled || !value) {
            return;
        }

        const serialized = typeof value === 'string' ? value : `${value.from}/${value.to}`;
        const next = dateChipValue(serialized, mode);

        if (!next) {
            return;
        }

        group.select(event, { value: serialized, label: next.label });
        handleCancel();
    };

    const valueProps: DatepickerValueProps =
        mode === 'range'
            ? {
                  mode,
                  value: typeof selection?.value === 'object' ? selection.value : null,
              }
            : {
                  mode,
                  value: typeof selection?.value === 'string' ? selection.value : null,
              };

    return (
        <>
            <button
                ref={anchorRef}
                type="button"
                disabled={disabled}
                onClick={handleToggle}
                className={cn(
                    styles.chip,
                    styles.date,
                    selection && styles.selected,
                    group.itemClassName,
                    className
                )}
                data-test-id={testId}
            >
                <TypographyText size={14}>{selection?.label ?? children}</TypographyText>
            </button>
            <DatepickerPopover
                key={JSON.stringify([mode, group.value])}
                {...valueProps}
                onChange={handleApply}
                open={open && !disabled}
                anchorElement={anchorRef.current}
                onClose={handleClose}
                onCancel={handleCancel}
                getPortalContainer={getPortalContainer}
                dataTestId={getId('popup')}
            />
        </>
    );
}

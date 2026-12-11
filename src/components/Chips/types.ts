import type { ChangeEvent, MouseEvent } from 'react';

export type ChipsSingleChangePayload =
    | { value: string; label: string }
    | { value: null; label: null };

export type ChipsMultipleChangePayload = {
    /** Выбранные значения в порядке выбора. */
    value: string[];
};

export type ChipsSingleChangeEvent = ChangeEvent<HTMLInputElement> | MouseEvent<HTMLButtonElement>;

import { createContext, type ChangeEvent } from 'react';

import type { ChipsSingleChangeEvent, ChipsSingleChangePayload } from './types';

export type ChipsSelection =
    | {
          multiselect: false;
          value: string | null;
          select: (event: ChipsSingleChangeEvent, payload: ChipsSingleChangePayload) => void;
      }
    | {
          multiselect: true;
          value: readonly string[];
          select: (event: ChangeEvent<HTMLInputElement>, payload: ChipsSingleChangePayload) => void;
      };

export type ChipsContextValue = ChipsSelection & {
    name: string;
    disabled: boolean;
    itemClassName: string;
    getId: (suffix: string) => string | undefined;
};

export type ChipsSingleContextValue = Extract<ChipsContextValue, { multiselect: false }>;

export const ChipsContext = createContext<ChipsContextValue | null>(null);

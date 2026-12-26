import { forwardRef } from 'react';

import { Portal } from '../Portal';

import { PopoverSurface } from './components/popover-surface';
import type { PopoverProps } from './types';

import '../../styles/effects.css';

export type { PopoverProps, PopoverPosition } from './types';

export const Popover = forwardRef<HTMLDivElement, PopoverProps>(
    ({ open, anchorElement, getPortalContainer, ...restProps }, ref) => {
        if (!open || !anchorElement) {
            return null;
        }

        const getDefaultContainer = () => anchorElement.ownerDocument.body;

        return (
            <Portal getPortalContainer={getPortalContainer ?? getDefaultContainer}>
                <PopoverSurface {...restProps} anchorElement={anchorElement} ref={ref} />
            </Portal>
        );
    }
);

Popover.displayName = 'Popover';

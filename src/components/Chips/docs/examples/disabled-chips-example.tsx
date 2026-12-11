import { Chips, type ChipsMultipleProps } from '../..';

import { PositionChips } from './position-chips';

type DisabledChipsExampleProps = Pick<ChipsMultipleProps, 'view'>;

export function DisabledChipsExample({ view }: DisabledChipsExampleProps) {
    return (
        <Chips view={view} multiselect defaultValue={['btn', 'unknown']}>
            <PositionChips includeDisabled />
        </Chips>
    );
}

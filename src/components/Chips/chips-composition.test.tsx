import { afterEach, beforeEach, expect, rstest, test } from '@koslibs/builder/rstest';
import { act, createRef, type ReactNode } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { renderToString } from 'react-dom/server';

import { TypographyText } from '../Typography/text';

import { ChipsTestGroup } from './test-fixtures/chips-test-group.spec';
import { NestedOptions } from './test-fixtures/nested-options.spec';
import { PeriodChips } from './test-fixtures/period-chips.spec';

import { Chip, Chips } from '.';

import styles from './index.module.css';

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
    Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
    container = document.createElement('div');
    document.body.append(container);
    root = createRoot(container);
});

afterEach(async () => {
    await act(async () => root.unmount());
    container.remove();
});

async function render(node: ReactNode) {
    await act(async () => root.render(node));
}

function part<T extends HTMLElement = HTMLElement>(id: string) {
    return document.querySelector<T>(`[data-test-id="${id}"]`)!;
}

async function click(id: string) {
    await act(async () => part(id).click());
}

async function input(field: string, value: string) {
    await act(async () => {
        const element = part<HTMLInputElement>(`custom-popup-panel-${field}`);

        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(
            element,
            value
        );
        element.dispatchEvent(new Event('input', { bubbles: true }));
    });
}

test('composed presets preserve order and emit labels through input change events', async () => {
    const handleChange = rstest.fn();
    const ref = createRef<HTMLFieldSetElement>();

    await render(<ChipsTestGroup {...{ defaultValue: 'all', onChange: handleChange, ref }} />);
    expect(ref.current).toBe(container.firstElementChild);
    expect(container.textContent).toBe('AllWeekBlockedCustom range');
    await click('chips-week');
    expect(part<HTMLInputElement>('chips-week').checked).toBe(true);
    expect(handleChange).toHaveBeenLastCalledWith(expect.objectContaining({ type: 'change' }), {
        value: 'week',
        label: 'Week',
    });
    await click('chips-week');
    await click('chips-blocked');
    expect(handleChange).toHaveBeenCalledTimes(1);
});

test('changing the group view updates memoized chips and keeps the selected value', async () => {
    const handleChange = rstest.fn();

    await render(
        <Chips view="secondary" defaultValue="co" onChange={handleChange} dataTestId="chips">
            <NestedOptions />
        </Chips>
    );

    expect(container.querySelector('fieldset')!.hasAttribute('view')).toBe(false);
    expect(part('chips-co').nextElementSibling!.classList.contains(styles.secondary)).toBe(true);
    expect(part('chips-btn').nextElementSibling!.classList.contains(styles.secondary)).toBe(true);

    await click('chips-btn');
    await render(
        <Chips defaultValue="co" onChange={handleChange} dataTestId="chips">
            <NestedOptions />
        </Chips>
    );

    expect(part('chips-btn').nextElementSibling!.classList.contains(styles.secondary)).toBe(false);
    expect(part<HTMLInputElement>('chips-btn').checked).toBe(true);
    expect(handleChange).toHaveBeenCalledTimes(1);
});

test('calendar chips inherit the view without losing an open draft when it changes', async () => {
    const handleChange = rstest.fn();

    await render(<ChipsTestGroup view="secondary" defaultValue="week" onChange={handleChange} />);

    expect(part('custom').classList.contains(styles.secondary)).toBe(true);

    await click('custom');
    await input('from', '2026-12-08');
    await input('to', '2026-12-21');
    await render(<ChipsTestGroup view="primary" defaultValue="week" onChange={handleChange} />);

    expect(part('custom').classList.contains(styles.secondary)).toBe(false);
    expect(part<HTMLInputElement>('custom-popup-panel-from').value).toBe('2026-12-08');
    expect(part<HTMLInputElement>('chips-week').checked).toBe(true);
    expect(handleChange).not.toHaveBeenCalled();

    await click('custom-popup-panel-apply');

    expect(part('custom').textContent).toBe('8 – 21 Dec 2026');
    expect(part('custom').classList.contains(styles.selected)).toBe(true);
    expect(handleChange).toHaveBeenCalledTimes(1);
});

test('range draft preserves the preset until Apply and serializes both inclusive dates', async () => {
    const handleChange = rstest.fn();

    await render(<ChipsTestGroup {...{ defaultValue: 'week', onChange: handleChange }} />);
    await click('custom');
    await input('from', '2026-12-08');
    await input('to', '2026-12-21');
    expect(part<HTMLInputElement>('chips-week').checked).toBe(true);
    expect(part('custom').textContent).toBe('Custom range');
    expect(handleChange).not.toHaveBeenCalled();
    await click('custom-popup-panel-apply');
    expect(part('custom-popup-panel')).toBeNull();
    expect(part('custom').textContent).toBe('8 – 21 Dec 2026');
    expect(part('custom').classList.contains(styles.selected)).toBe(true);
    expect(part<HTMLInputElement>('chips-week').checked).toBe(false);
    expect(handleChange).toHaveBeenLastCalledWith(expect.objectContaining({ type: 'click' }), {
        value: '2026-12-08/2026-12-21',
        label: '8 – 21 Dec 2026',
    });
    await click('chips-all');
    expect(part('custom').textContent).toBe('Custom range');
    expect(part('custom').classList.contains(styles.selected)).toBe(false);
    expect(handleChange).toHaveBeenLastCalledWith(expect.anything(), {
        value: 'all',
        label: 'All',
    });
});

test('date-single selects one date and calendar selection commits only on Apply', async () => {
    const handleChange = rstest.fn();

    await render(
        <Chips defaultValue="2026-12-08" onChange={handleChange}>
            <Chip type="date-single" dataTestId="custom">
                Choose date
            </Chip>
        </Chips>
    );
    expect(part('custom').textContent).toBe('8 Dec 2026');
    await click('custom');
    await click('custom-popup-panel-day-2026-12-09');
    expect(part('custom').textContent).toBe('8 Dec 2026');
    expect(handleChange).not.toHaveBeenCalled();
    await click('custom-popup-panel-apply');
    expect(part('custom').textContent).toBe('9 Dec 2026');
    expect(handleChange).toHaveBeenLastCalledWith(expect.anything(), {
        value: '2026-12-09',
        label: '9 Dec 2026',
    });
});

test('controlled selection waits for the caller and external updates refresh an open draft', async () => {
    const handleChange = rstest.fn();

    await render(<ChipsTestGroup {...{ value: 'week', onChange: handleChange }} />);
    await click('custom');
    await input('from', '2026-12-08');
    await input('to', '2026-12-21');
    await click('custom-popup-panel-apply');
    expect(part<HTMLInputElement>('chips-week').checked).toBe(true);
    expect(part('custom').textContent).toBe('Custom range');
    await render(
        <ChipsTestGroup {...{ value: '2026-12-08/2026-12-21', onChange: handleChange }} />
    );
    await click('custom');
    await input('to', '2026-12-25');
    await render(
        <ChipsTestGroup {...{ value: '2025-12-28/2026-01-08', onChange: handleChange }} />
    );
    expect(part('custom').textContent).toBe('28 Dec 2025 – 8 Jan 2026');
    expect(part<HTMLInputElement>('custom-popup-panel-from').value).toBe('2025-12-28');
    expect(part<HTMLInputElement>('custom-popup-panel-to').value).toBe('2026-01-08');
    expect(handleChange).toHaveBeenCalledTimes(1);
    await click('custom-popup-panel-apply');
    expect(part('custom-popup-panel')).toBeNull();
    expect(handleChange).toHaveBeenCalledTimes(1);
    await render(<ChipsTestGroup {...{ value: null, onChange: handleChange }} />);
    expect(container.querySelector('input:checked')).toBeNull();
    expect(part('custom').classList.contains(styles.selected)).toBe(false);
});

test('Cancel, outside click, Escape and trigger dismissal discard the draft on reopening', async () => {
    const handleChange = rstest.fn();

    await render(
        <ChipsTestGroup
            {...{ defaultValue: '2026-12-08', onChange: handleChange }}
            dateType={'date-single'}
        />
    );

    for (const dismiss of ['cancel', 'outside', 'escape', 'trigger']) {
        await click('custom');
        await input('date', '2026-12-09');

        if (dismiss === 'cancel') {
            await click('custom-popup-panel-cancel');
        }

        if (dismiss === 'outside') {
            await act(async () =>
                document.body.dispatchEvent(new Event('pointerdown', { bubbles: true }))
            );
        }

        if (dismiss === 'escape') {
            await act(async () =>
                part('custom-popup-panel-date').dispatchEvent(
                    new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })
                )
            );
        }

        if (dismiss === 'trigger') {
            await click('custom');
        }

        expect(part('custom-popup-panel')).toBeNull();
        await click('custom');
        expect(part<HTMLInputElement>('custom-popup-panel-date').value).toBe('2026-12-08');
        await click('custom-popup-panel-cancel');
    }

    expect(handleChange).not.toHaveBeenCalled();
});

test('disabling an open chip or its group closes the portal and discards draft', async () => {
    const handleChange = rstest.fn();

    for (const disableGroup of [false, true]) {
        await render(
            <ChipsTestGroup
                {...{ value: '2026-12-08', onChange: handleChange }}
                dateType={'date-single'}
            />
        );
        await click('custom');
        await input('date', '2026-12-09');
        await render(
            <ChipsTestGroup
                {...{ value: '2026-12-08', onChange: handleChange, disabled: disableGroup }}
                dateType={'date-single'}
                dateDisabled={!disableGroup}
            />
        );
        expect(part('custom-popup-panel')).toBeNull();
        expect(part<HTMLButtonElement>('custom').disabled).toBe(true);
        await click('custom');
        expect(part('custom-popup-panel')).toBeNull();
        await render(
            <ChipsTestGroup
                {...{ value: '2026-12-08', onChange: handleChange }}
                dateType={'date-single'}
            />
        );
        await click('custom');
        expect(part<HTMLInputElement>('custom-popup-panel-date').value).toBe('2026-12-08');
        await click('custom-popup-panel-cancel');
    }

    await render(<ChipsTestGroup {...{ value: 'week', onChange: handleChange, disabled: true }} />);
    await click('chips-all');
    expect(part<HTMLInputElement>('chips-week').checked).toBe(true);
    expect(handleChange).not.toHaveBeenCalled();
});

test('incomplete and reversed ranges cannot apply and one-day ranges keep both boundaries', async () => {
    const handleChange = rstest.fn();

    await render(<ChipsTestGroup {...{ defaultValue: 'week', onChange: handleChange }} />);
    await click('custom');
    await input('from', '2026-12-08');
    expect(part<HTMLButtonElement>('custom-popup-panel-apply').disabled).toBe(true);
    await input('to', '2026-12-07');
    await click('custom-popup-panel-apply');
    expect(handleChange).not.toHaveBeenCalled();
    await input('to', '2026-12-08');
    await click('custom-popup-panel-apply');
    expect(handleChange).toHaveBeenLastCalledWith(expect.anything(), {
        value: '2026-12-08/2026-12-08',
        label: '8 Dec 2026',
    });
});

test('range labels handle month and year boundaries and unknown values select nothing', async () => {
    const handleChange = rstest.fn();

    for (const [value, label] of [
        ['2026-11-28/2026-12-08', '28 Nov – 8 Dec 2026'],
        ['2025-12-28/2026-01-08', '28 Dec 2025 – 8 Jan 2026'],
        ['week-missing', 'Custom range'],
        ['2026-12-21/2026-12-08', 'Custom range'],
        ['2026-12-08', 'Custom range'],
    ]) {
        await render(<ChipsTestGroup {...{ value, onChange: handleChange }} />);
        expect(part('custom').textContent).toBe(label);
        expect(container.querySelector('input:checked')).toBeNull();
        expect(part('custom').classList.contains(styles.selected)).toBe(label !== 'Custom range');
    }

    expect(handleChange).not.toHaveBeenCalled();
});

test('date popup uses the supplied portal container', async () => {
    const handlePortalContainer = () => container;

    await render(
        <Chips>
            <Chip type="date-single" getPortalContainer={handlePortalContainer} dataTestId="custom">
                Date
            </Chip>
        </Chips>
    );
    await click('custom');
    expect(container.contains(part('custom-popup-panel'))).toBe(true);
});

test('external preset and unknown value changes reset the open calendar draft', async () => {
    const handleChange = rstest.fn();

    for (const [before, after] of [
        ['week', 'all'],
        ['missing-one', 'missing-two'],
    ]) {
        await render(<ChipsTestGroup {...{ value: before, onChange: handleChange }} />);
        await click('custom');
        await input('from', '2026-12-08');
        await input('to', '2026-12-21');
        await render(<ChipsTestGroup {...{ value: after, onChange: handleChange }} />);
        expect(part<HTMLInputElement>('custom-popup-panel-from').value).toBe('');
        expect(part<HTMLInputElement>('custom-popup-panel-to').value).toBe('');
        expect(part<HTMLButtonElement>('custom-popup-panel-apply').disabled).toBe(true);
        await click('custom-popup-panel-cancel');
    }

    expect(handleChange).not.toHaveBeenCalled();
});

test('date labels preserve calendar dates even when the local timezone skipped a day', async () => {
    const handleChange = rstest.fn();

    await render(
        <ChipsTestGroup {...{ value: '2011-12-30/2011-12-31', onChange: handleChange }} />
    );
    expect(part('custom').textContent).toBe('30 – 31 Dec 2011');
    expect(part('custom').classList.contains(styles.selected)).toBe(true);
    await render(
        <ChipsTestGroup
            {...{ value: '2011-12-30', onChange: handleChange }}
            dateType={'date-single'}
        />
    );
    expect(part('custom').textContent).toBe('30 Dec 2011');
    expect(handleChange).not.toHaveBeenCalled();
});

test('panel actions return keyboard focus to the date chip', async () => {
    await render(<ChipsTestGroup {...{ defaultValue: '2026-12-08' }} dateType={'date-single'} />);

    for (const action of ['apply', 'cancel', 'escape']) {
        await click('custom');
        const field = part<HTMLInputElement>('custom-popup-panel-date');

        field.focus();

        if (action === 'escape') {
            await act(async () =>
                field.dispatchEvent(
                    new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })
                )
            );
        } else {
            await click(`custom-popup-panel-${action}`);
        }

        expect(part('custom-popup-panel')).toBeNull();
        expect(document.activeElement).toBe(part('custom'));
    }
});

test('fragments and conditional children preserve preset selection', async () => {
    await render(
        <Chips defaultValue="week" dataTestId="chips">
            <>
                <Chip value="all">All</Chip>
                {false}
                <Chip value="week">Week</Chip>
            </>
        </Chips>
    );
    expect(part<HTMLInputElement>('chips-week').checked).toBe(true);
});

test('wrapped chips share selection and disabled state through group context', async () => {
    const handleChange = rstest.fn();

    await render(
        <Chips defaultValue="week" onChange={handleChange} disabled={false} dataTestId="chips">
            <TypographyText size={14}>Period</TypographyText>
            <PeriodChips />
        </Chips>
    );
    expect(part<HTMLInputElement>('chips-week').checked).toBe(true);
    await click('custom');
    await input('from', '2026-12-08');
    await input('to', '2026-12-21');
    await click('custom-popup-panel-apply');
    expect(part('custom').textContent).toBe('8 – 21 Dec 2026');
    expect(part<HTMLInputElement>('chips-week').checked).toBe(false);
    expect(handleChange).toHaveBeenLastCalledWith(expect.anything(), {
        value: '2026-12-08/2026-12-21',
        label: '8 – 21 Dec 2026',
    });
    await click('chips-all');
    expect(part<HTMLInputElement>('chips-all').checked).toBe(true);
    expect(part('custom').classList.contains(styles.selected)).toBe(false);
    expect(handleChange).toHaveBeenLastCalledWith(expect.anything(), {
        value: 'all',
        label: 'All',
    });
    await render(
        <Chips defaultValue="week" onChange={handleChange} disabled={true} dataTestId="chips">
            <TypographyText size={14}>Period</TypographyText>
            <PeriodChips />
        </Chips>
    );
    expect(part<HTMLInputElement>('chips-week').disabled).toBe(true);
    expect(part<HTMLButtonElement>('custom').disabled).toBe(true);
    await click('chips-week');
    await click('custom');
    expect(part('custom-popup-panel')).toBeNull();
    expect(handleChange).toHaveBeenCalledTimes(2);
});

test('calendar chips require single selection', () => {
    for (const type of ['date-single', 'date-range'] as const) {
        expect(() =>
            renderToString(
                <Chips multiselect>
                    <Chip type={type}>Date</Chip>
                </Chips>
            )
        ).toThrow(/single selection only/);
    }
});

test('multiselect context reaches memoized chips inside wrappers', async () => {
    const handleChange = rstest.fn();

    await render(
        <Chips multiselect value={['co']} onChange={handleChange} dataTestId="chips">
            <NestedOptions />
        </Chips>
    );
    expect(part<HTMLInputElement>('chips-co').type).toBe('checkbox');
    await click('chips-btn');
    expect(handleChange).toHaveBeenLastCalledWith(expect.anything(), { value: ['co', 'btn'] });
    expect(part<HTMLInputElement>('chips-btn').checked).toBe(false);
    await render(
        <Chips multiselect value={['co', 'btn']} onChange={handleChange} dataTestId="chips">
            <NestedOptions />
        </Chips>
    );
    expect(part<HTMLInputElement>('chips-btn').checked).toBe(true);
});

test('form reset leaves the applied date and open calendar draft intact', async () => {
    const handleChange = rstest.fn();

    await render(
        <form>
            <Chips defaultValue="2026-12-08" onChange={handleChange}>
                <Chip type="date-single" dataTestId="custom">
                    Date
                </Chip>
            </Chips>
        </form>
    );
    await click('custom');
    await input('date', '2026-12-12');
    await act(async () => container.querySelector('form')!.reset());

    expect(part('custom').textContent).toBe('8 Dec 2026');
    expect(part('custom-popup-panel')).not.toBeNull();
    expect(part<HTMLInputElement>('custom-popup-panel-date').value).toBe('2026-12-12');
    expect(handleChange).not.toHaveBeenCalled();
});

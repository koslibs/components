import { afterEach, beforeEach, expect, rstest, test } from '@koslibs/builder/rstest';
import { act, createRef, type ReactNode } from 'react';
import { createRoot, type Root } from 'react-dom/client';

import { ChipsOptions, defaultOptions as items } from './test-fixtures/chips-options.spec';

import { Chips } from '.';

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

function input(value: string, scope: Element = container) {
    return scope.querySelector<HTMLInputElement>(`input[value="${value}"]`)!;
}

function selected() {
    return Array.from(container.querySelectorAll<HTMLInputElement>('input:checked')).map(
        (element) => element.value
    );
}

async function click(value: string) {
    await act(async () => input(value).click());
}

test('single selection moves between items and a repeated click preserves its value', async () => {
    const handleChange = rstest.fn();

    await render(
        <Chips defaultValue="co" onChange={handleChange}>
            <ChipsOptions />
        </Chips>
    );
    expect(input('btn').type).toBe('radio');

    await click('btn');
    expect(selected()).toEqual(['btn']);
    expect(handleChange).toHaveBeenLastCalledWith(expect.anything(), {
        value: 'btn',
        label: 'BTN',
    });

    await click('btn');
    expect(selected()).toEqual(['btn']);
    expect(handleChange).toHaveBeenCalledTimes(1);
});

test('multiselect toggles independently and All is an ordinary value', async () => {
    const handleChange = rstest.fn();

    await render(
        <Chips multiselect defaultValue={['co']} onChange={handleChange}>
            <ChipsOptions />
        </Chips>
    );
    expect(input('btn').type).toBe('checkbox');

    await click('all');
    expect(handleChange).toHaveBeenLastCalledWith(expect.anything(), { value: ['co', 'all'] });

    await click('btn');
    await click('co');
    expect(selected()).toEqual(['all', 'btn']);

    await click('all');
    await click('btn');
    expect(selected()).toEqual([]);
    expect(handleChange).toHaveBeenLastCalledWith(expect.anything(), { value: [] });
});

test('controlled single and multiselect wait for caller updates, including empty values', async () => {
    const handleChange = rstest.fn();

    await render(
        <Chips value={null} onChange={handleChange}>
            <ChipsOptions />
        </Chips>
    );
    await click('co');
    expect(selected()).toEqual([]);
    expect(handleChange).toHaveBeenLastCalledWith(expect.anything(), { value: 'co', label: 'CO' });

    await render(
        <Chips value="btn" onChange={handleChange}>
            <ChipsOptions />
        </Chips>
    );
    expect(selected()).toEqual(['btn']);

    await render(
        <Chips multiselect value={[]} onChange={handleChange}>
            <ChipsOptions />
        </Chips>
    );
    await click('co');
    expect(selected()).toEqual([]);

    await render(
        <Chips multiselect value={['co']} onChange={handleChange}>
            <ChipsOptions />
        </Chips>
    );
    expect(selected()).toEqual(['co']);
    expect(handleChange).toHaveBeenCalledTimes(2);
});

test('disabled items retain selection and disabled groups cannot change', async () => {
    const handleChange = rstest.fn();

    await render(
        <Chips multiselect defaultValue={['unknown']} onChange={handleChange}>
            <ChipsOptions />
        </Chips>
    );
    expect(input('unknown').disabled).toBe(true);
    await click('unknown');
    expect(handleChange).not.toHaveBeenCalled();

    await click('btn');
    expect(handleChange).toHaveBeenLastCalledWith(expect.anything(), { value: ['unknown', 'btn'] });

    await render(
        <Chips multiselect disabled onChange={handleChange}>
            <ChipsOptions />
        </Chips>
    );
    expect(input('co').disabled).toBe(true);
    await click('co');
    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(selected()).toEqual(['btn', 'unknown']);
});

test('multiselect removes duplicates while preserving values of unrendered and disabled chips', async () => {
    const handleChange = rstest.fn();

    await render(
        <Chips
            multiselect
            defaultValue={['missing', 'co', 'co', 'unknown']}
            onChange={handleChange}
        >
            <ChipsOptions />
        </Chips>
    );
    expect(selected()).toEqual(['co', 'unknown']);

    await click('btn');
    expect(handleChange).toHaveBeenLastCalledWith(expect.anything(), {
        value: ['missing', 'co', 'unknown', 'btn'],
    });

    await render(
        <Chips multiselect onChange={handleChange}>
            <ChipsOptions options={items.filter((item) => item.value !== 'co')} />
        </Chips>
    );
    await click('all');
    expect(handleChange).toHaveBeenLastCalledWith(expect.anything(), {
        value: ['missing', 'co', 'unknown', 'btn', 'all'],
    });
});

test('separate single groups do not interfere with each other', async () => {
    await render(
        <>
            <Chips defaultValue="co">
                <ChipsOptions />
            </Chips>
            <Chips defaultValue="btn">
                <ChipsOptions />
            </Chips>
        </>
    );
    const groups = container.querySelectorAll('fieldset');

    expect(input('co', groups[0]).name).not.toBe(input('btn', groups[1]).name);
    await act(async () => input('all', groups[1]).click());
    expect(input('co', groups[0]).checked).toBe(true);
    expect(input('all', groups[1]).checked).toBe(true);
});

test('form reset leaves the uncontrolled selection intact without submitting internal inputs', async () => {
    const handleChange = rstest.fn();

    await render(
        <form>
            <Chips multiselect defaultValue={['co']} onChange={handleChange}>
                <ChipsOptions />
            </Chips>
        </form>
    );
    await click('btn');
    const form = container.querySelector('form')!;

    expect([...new FormData(form)]).toEqual([]);
    await act(async () => form.reset());
    expect(selected()).toEqual(['co', 'btn']);
    expect(handleChange).toHaveBeenCalledTimes(1);
});

test('forwards the group ref and native attributes without extra data or aria metadata', async () => {
    const ref = createRef<HTMLFieldSetElement>();

    await render(
        <Chips ref={ref} id="positions" title="Positions" dataTestId="chips">
            <ChipsOptions />
        </Chips>
    );
    expect(ref.current).toBe(container.firstElementChild);
    expect(ref.current?.id).toBe('positions');
    expect(ref.current?.title).toBe('Positions');
    expect(input('btn').getAttribute('data-test-id')).toBe('chips-btn');

    for (const element of container.querySelectorAll('*')) {
        expect(
            element
                .getAttributeNames()
                .filter(
                    (name) =>
                        name.startsWith('aria-') ||
                        (name.startsWith('data-') && name !== 'data-test-id')
                )
        ).toEqual([]);
    }
});

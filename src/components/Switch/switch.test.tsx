import { afterEach, beforeEach, expect, rstest, test } from '@koslibs/builder/rstest';
import { act, createRef, type ChangeEvent } from 'react';
import { createRoot, type Root } from 'react-dom/client';

import { Switch } from '.';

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

test('the label toggles an uncontrolled switch and the ref exposes its input', async () => {
    const ref = createRef<HTMLInputElement>();

    await act(async () =>
        root.render(
            <label>
                Hide hands without actions
                <Switch ref={ref} dataTestId="hands-switch" />
            </label>
        )
    );

    const input = ref.current!;
    const label = container.querySelector('label')!;

    expect(input.type).toBe('checkbox');
    expect(input.getAttribute('role')).toBe('switch');
    expect(input.getAttribute('data-test-id')).toBe('hands-switch');
    expect(input.checked).toBe(false);

    await act(async () => label.click());
    expect(input.checked).toBe(true);

    await act(async () => label.click());
    expect(input.checked).toBe(false);
});

test('a controlled switch emits the next value and renders the supplied checked state', async () => {
    const handleChange = rstest.fn((event: ChangeEvent<HTMLInputElement>) => {
        return event.currentTarget.checked;
    });

    await act(async () =>
        root.render(<Switch checked={false} onChange={handleChange} aria-label="Show details" />)
    );

    const input = container.querySelector('input')!;

    await act(async () => input.click());
    expect(handleChange).toHaveReturnedWith(true);
    expect(input.checked).toBe(false);

    await act(async () =>
        root.render(<Switch checked onChange={handleChange} aria-label="Show details" />)
    );
    expect(input.checked).toBe(true);
    expect(handleChange).toHaveBeenCalledTimes(1);
});

test('a disabled switch preserves its initial value when its label is clicked', async () => {
    const handleChange = rstest.fn();

    await act(async () =>
        root.render(
            <label>
                Show details
                <Switch defaultChecked disabled onChange={handleChange} />
            </label>
        )
    );

    const input = container.querySelector('input')!;
    const label = container.querySelector('label')!;

    await act(async () => label.click());
    expect(input.checked).toBe(true);
    expect(handleChange).not.toHaveBeenCalled();
});

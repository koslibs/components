import { afterEach, beforeEach, expect, rstest, test } from '@koslibs/builder/rstest';
import { NoteIcon } from '@koslibs/icons/NoteIcon';
import { act, createRef } from 'react';
import { createRoot, type Root } from 'react-dom/client';

import { Plate, type PlateProps } from '.';

import typography from '../Typography/index.module.css';
import sizes from '../Typography/preset.module.css';
import styles from './index.module.css';

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
    Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
    container = document.createElement('div');
    document.body.append(container);
    root = createRoot(container);
});

afterEach(() => {
    act(() => root.unmount());
    container.remove();
});

function render(props: PlateProps = {}) {
    const ref = createRef<HTMLDivElement>();

    act(() => root.render(<Plate ref={ref} {...props} />));

    return ref.current!;
}

function click(element: HTMLElement) {
    act(() => element.click());
}

const message = { title: 'Курсы валют', children: 'Курс на дату турнира' };

test('common plate defaults, ref, custom class, id and test hooks', () => {
    const plate = render({ ...message, id: 'notice', className: 'extra', dataTestId: 'rate' });

    expect(plate.id).toBe('notice');
    expect(plate.dataset.testId).toBe('rate');

    for (const name of [styles.common, styles.rounded, styles.border, 'extra']) {
        expect(plate.classList.contains(name)).toBe(true);
    }

    expect(plate.querySelector('button')).toBeNull();
    expect(plate.classList.contains(styles.shadow)).toBe(false);
    expect(plate.querySelector('.' + typography['weight-bold'])?.textContent).toBe(message.title);
    expect(plate.querySelector('.' + sizes['size-14'])?.textContent).toBe(message.children);
});

test('each of the five views supports both shapes with and without a border', () => {
    for (const view of ['common', 'positive', 'negative', 'attention', 'custom'] as const) {
        for (const rounded of [true, false]) {
            for (const border of [true, false]) {
                const plate = render({ ...message, view, rounded, border });

                expect(plate.classList.contains(styles[view])).toBe(true);
                expect(plate.classList.contains(styles.rounded)).toBe(rounded);
                expect(plate.classList.contains(styles.border)).toBe(border);
            }
        }
    }
});

test('custom colors and optional shadow are scoped to one plate', () => {
    const plate = render({
        view: 'custom',
        background: 'var(--status-color-teal-background)',
        borderColor: 'var(--status-color-teal-foreground)',
        shadow: true,
        style: { width: 320 },
        leftAddons: <NoteIcon />,
    });

    expect(plate.style.width).toBe('320px');
    expect(plate.style.getPropertyValue('--plate-background')).toBe(
        'var(--status-color-teal-background)'
    );
    expect(plate.style.getPropertyValue('--plate-accent')).toBe(
        'var(--status-color-teal-foreground)'
    );
    expect(plate.classList.contains(styles.shadow)).toBe(true);
    expect(plate.querySelector('svg')).not.toBeNull();

    render({ ...message, view: 'negative' });
    expect(plate.style.getPropertyValue('--plate-background')).toBe('');
    expect(plate.style.getPropertyValue('--plate-accent')).toBe('');
});

test('light title, optional description, secondary details, line and width limits', () => {
    const plate = render({ title: message.title, titleView: 'light', foldable: true });

    expect(plate.querySelector('.' + sizes['size-14'])?.textContent).toBe(message.title);
    expect(plate.querySelector('.' + typography['weight-bold'])).toBeNull();
    expect(plate.querySelector('button')).toBeNull();

    for (const rowLimit of [1, 2, 3] as const) {
        render({
            children: message.children,
            contentColor: 'secondary',
            rowLimit,
            limitContentWidth: true,
        });
        const text = plate.querySelector('.' + typography['rowLimit' + rowLimit]);

        expect(text?.textContent).toBe(message.children);
        expect(text?.classList.contains(styles.secondary)).toBe(true);
        expect(plate.classList.contains(styles.limited)).toBe(true);
    }

    render({ children: 0, foldable: true, defaultFolded: true, limitContentWidth: false });
    expect(plate.textContent).toBe('0');
    expect(plate.querySelector('button')).toBeNull();
    expect(plate.classList.contains(styles.limited)).toBe(false);
});

test('title and chevron toggle the description and lower actions, side actions stay independent', () => {
    const handleToggle = rstest.fn();
    const handleAction = rstest.fn();
    const plate = render({
        ...message,
        dataTestId: 'info',
        foldable: true,
        defaultFolded: true,
        onToggle: handleToggle,
        buttons: <button onClick={handleAction}>Справа</button>,
        subAddons: <button onClick={handleAction}>Снизу</button>,
    });
    const toggle = plate.querySelector<HTMLButtonElement>('[data-test-id="info-toggle"]')!;

    expect(toggle.type).toBe('button');
    expect(toggle.querySelector('svg')?.getAttribute('width')).toBe('18');
    expect(plate.textContent).toBe(message.title + 'Справа');
    click(plate.querySelector('button')!);
    expect(handleAction).toHaveBeenCalledTimes(1);
    expect(handleToggle).not.toHaveBeenCalled();

    click(plate.querySelector<HTMLElement>('.' + styles.title)!);
    expect(plate.textContent).toContain(message.children);
    expect(plate.textContent).toContain('Снизу');
    click(plate.querySelector<HTMLButtonElement>('.' + styles.bottom + ' button')!);
    expect(handleAction).toHaveBeenCalledTimes(2);
    expect(handleToggle.mock.calls).toEqual([[false]]);

    click(toggle);
    expect(handleToggle.mock.calls).toEqual([[false], [true]]);
    expect(plate.textContent).toBe(message.title + 'Справа');
});

test('controlled folding only changes after the parent updates folded', () => {
    const handleToggle = rstest.fn();
    const props = { ...message, foldable: true, defaultFolded: true, onToggle: handleToggle };
    const plate = render({ ...props, folded: false });

    click(plate.querySelector('button')!);
    expect(handleToggle).toHaveBeenCalledWith(true);
    expect(plate.textContent).toContain(message.children);
    render({ ...props, folded: true });
    expect(plate.textContent).toBe(message.title);
    render({ ...props, folded: true, foldable: false });
    expect(plate.textContent).toContain(message.children);
    expect(plate.querySelector('button')).toBeNull();
});

test('folding requires both title and content and takes priority over closing', () => {
    const props = { ...message, foldable: true, hasCloser: true, dataTestId: 'info' };
    const plate = render(props);

    expect(plate.querySelectorAll('button')).toHaveLength(1);
    expect(plate.querySelector('[data-test-id="info-toggle"]')).not.toBeNull();
    render({ ...props, children: [null, '   '] });
    expect(plate.querySelector('[data-test-id="info-close"]')).not.toBeNull();
    render({ ...props, children: false });
    expect(plate.querySelector('[data-test-id="info-close"]')).not.toBeNull();
    render({ ...props, title: '', defaultFolded: true });
    expect(plate.textContent).toContain(message.children);
    expect(plate.querySelector('[data-test-id="info-toggle"]')).toBeNull();
});

test('closing removes the message and calls onClose once', () => {
    const handleClose = rstest.fn();
    const plate = render({ ...message, hasCloser: true, onClose: handleClose });
    const close = plate.querySelector('button')!;

    expect(close.type).toBe('button');
    click(close);
    expect(handleClose).toHaveBeenCalledTimes(1);
    expect(container.childElementCount).toBe(0);
});

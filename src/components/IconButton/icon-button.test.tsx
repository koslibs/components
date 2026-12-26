import { afterEach, beforeEach, expect, rstest, test } from '@koslibs/builder/rstest';
import { FlagFilledIcon, PlusIcon, TickCircleIcon } from '@koslibs/icons';
import { act, createRef, type ReactNode } from 'react';
import { createRoot, type Root } from 'react-dom/client';

import { IconButton } from '.';

import buttonColors from '../Button/colors.module.css';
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

function render(children: ReactNode) {
    act(() => root.render(children));

    return container.querySelector('button')!;
}

test('defaults to a rectangular primary button and forwards native props and the ref', () => {
    const ref = createRef<HTMLButtonElement>();
    const handleClick = rstest.fn();

    const button = render(
        <IconButton
            ref={ref}
            Icon={PlusIcon}
            title="Добавить"
            className="custom"
            dataTestId="add"
            onClick={handleClick}
        />
    );

    expect(ref.current).toBe(button);
    expect(button.type).toBe('button');
    expect(button.title).toBe('Добавить');
    expect(button.dataset.testId).toBe('add');
    expect(button.classList.contains('custom')).toBe(true);
    expect(button.classList.contains(styles.rectangular)).toBe(true);
    expect(button.classList.contains(buttonColors.primary)).toBe(true);
    expect(button.classList.contains(styles['size-40'])).toBe(true);
    expect(button.querySelector('svg')?.getAttribute('width')).toBe('20');
    expect(button.textContent).toBe('');

    act(() => button.click());
    expect(handleClick).toHaveBeenCalledTimes(1);
    expect(render(<IconButton Icon={PlusIcon} type="submit" />).type).toBe('submit');
});

test('maps each button size to the documented icon dimensions for both shapes', () => {
    const sizes = [
        [24, 16],
        [28, 18],
        [32, 18],
        [40, 20],
        [48, 24],
        [56, 24],
        [64, 28],
        [72, 32],
    ] as const;

    for (const shape of ['rectangular', 'rounded'] as const) {
        for (const [size, glyph] of sizes) {
            const button = render(<IconButton Icon={PlusIcon} shape={shape} size={size} />);
            const icon = button.querySelector('svg')!;

            expect(button.classList.contains(styles[shape])).toBe(true);
            expect(button.classList.contains(styles[`size-${size}`])).toBe(true);
            expect(icon.getAttribute('width')).toBe(String(glyph));
            expect(icon.getAttribute('height')).toBe(String(glyph));
        }
    }
});

test('uses Button colors for all six base views', () => {
    for (const view of [
        'primary',
        'secondary',
        'accent',
        'outlined',
        'transparent',
        'text',
    ] as const) {
        const button = render(<IconButton Icon={PlusIcon} view={view} />);

        expect(button.classList.contains(buttonColors[view])).toBe(true);
        expect(button.classList.contains(styles.status)).toBe(false);
    }
});

test('applies each status pair and clears selection when the tone changes', () => {
    const flag = render(
        <IconButton Icon={FlagFilledIcon} view="status" tone="attention" selected />
    );

    expect(flag.classList.contains(styles.selected)).toBe(true);
    expect(flag.hasAttribute('selected')).toBe(false);

    for (const tone of [
        'positive',
        'attention',
        'purple',
        'neutral',
        'negative',
        'info',
        'teal',
        'sand',
    ] as const) {
        const button = render(<IconButton Icon={TickCircleIcon} view="status" tone={tone} />);

        expect(button.classList.contains(styles.status)).toBe(true);
        expect(button.classList.contains(styles[tone])).toBe(true);
        expect(button.classList.contains(styles.selected)).toBe(false);
        expect(button.hasAttribute('tone')).toBe(false);
        expect(button.hasAttribute('view')).toBe(false);
    }
});

test('loading replaces the icon without losing the tone and prevents clicks until completion', () => {
    const handleClick = rstest.fn();
    const props = {
        Icon: TickCircleIcon,
        view: 'status',
        tone: 'positive',
        size: 32,
        dataTestId: 'review',
        onClick: handleClick,
    } as const;

    const button = render(<IconButton {...props} loading />);

    expect(button.disabled).toBe(true);
    expect(button.classList.contains(buttonColors.loading)).toBe(true);
    expect(button.classList.contains(styles.positive)).toBe(true);
    expect(button.children).toHaveLength(1);
    expect(button.firstElementChild?.getAttribute('data-test-id')).toBe('review-loader');
    expect(button.firstElementChild?.classList.contains(buttonColors.loader)).toBe(true);
    act(() => button.click());
    expect(handleClick).not.toHaveBeenCalled();

    render(<IconButton {...props} disabled />);
    expect(button.disabled).toBe(true);
    expect(button.classList.contains(buttonColors.loading)).toBe(false);
    expect(button.querySelector('[data-test-id="review-loader"]')).toBeNull();
    expect(button.querySelector('svg')?.getAttribute('width')).toBe('18');
    act(() => button.click());
    expect(handleClick).not.toHaveBeenCalled();

    render(<IconButton {...props} />);
    act(() => button.click());
    expect(handleClick).toHaveBeenCalledTimes(1);
});

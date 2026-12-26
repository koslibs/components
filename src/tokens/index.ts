import type { ColorToken } from './colors';

export type { ColorToken } from './colors';

export function colorVar<Name extends ColorToken>(name: Name): `var(--${Name})` {
    return `var(--${name})`;
}

/** Read the current CSS value at the element that will use it, e.g. a chart container. */
export function getColor(name: ColorToken, element?: Element): string {
    const target = element ?? globalThis.document?.documentElement;
    const view = target?.ownerDocument.defaultView;

    if (!target || !view) {
        throw new Error('getColor requires a browser document. Use colorVar during SSR.');
    }

    const value = view.getComputedStyle(target).getPropertyValue(`--${name}`).trim();

    if (!value) {
        throw new Error(`Missing --${name}. Import @koslibs/components/colors.css.`);
    }

    return value;
}

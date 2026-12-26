import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { parseGroup, readRegistry, renderColors } from '../scripts/color-registry.mjs';
import { colorVar, getColor } from '../src/tokens/index.ts';

const directory = fileURLToPath(new URL('../tokens/colors/', import.meta.url));
const registry = readRegistry(directory);
const { css, types } = renderColors(registry);

test('both themes and ColorToken cover every UI color exactly once', () => {
    const names = [...registry.keys()];

    assert.equal(names.length, 136);
    assert.deepEqual(
        Array.from(types.matchAll(/\| '([^']+)'/g), (match) => match[1]),
        names
    );
    assert.doesNotMatch(css, /--(?:playing-card|matrix|result)-/);

    const [light, dark] = css.split('.koslibs-dark {');

    for (const theme of [light, dark]) {
        assert.deepEqual(
            Array.from(theme.matchAll(/--([\w-]+):/g), (match) => match[1]),
            names
        );
        assert.match(theme, /--action-color-selected: var\(--color-gold-200\);/);
        assert.match(theme, /--input-color-negative: var\(--status-color-negative-foreground\);/);
    }

    assert.match(light, /--action-color-primary: var\(--color-orange-500\);/);
    assert.match(dark, /--action-color-primary: #d95300;/);
    assert.match(light, /--overlay-color-backdrop: rgba\(0, 0, 0, 0\.7\);/);
    assert.match(dark, /--overlay-color-backdrop: rgba\(0, 0, 0, 0\.6\);/);
    assert.match(dark, /--skeleton-color-fill-inverse: rgba\(33, 31, 29, 0\.24\);/);
    assert.match(dark, /--color-neutral-transparent: transparent;/);
});

test('rejects invalid values, duplicate keys and implicit fallback between modes', () => {
    const light = { value: '#112233' };
    const source = (dark) => JSON.stringify({ 'chart-color-test': { light, dark } });

    assert.throws(() => parseGroup(source(undefined), 'test'), /dark/);

    for (const dark of [
        { value: '#fff' },
        { value: 'var(--x)' },
        { value: '#FFFFFF', opacity: 1.1 },
        { value: '#FFFFFF', opacity: -1 },
        { value: '{chart-color-test}', ref: 'extra' },
    ]) {
        assert.throws(() => parseGroup(source(dark), 'test'), /test:/);
    }

    assert.throws(() => parseGroup('{"a":1,"a":2}', 'test'), /duplicate key/);
    assert.throws(() => parseGroup('{"a":{"dark":1,"dark":2}}', 'test'), /duplicate key/);
});

test('validates references independently, without flattening aliases', () => {
    const updated = structuredClone(registry);
    const token = updated.get('action-color-primary');

    token.dark.value = '{matrix-color-fill-0}';
    assert.throws(() => renderColors(updated), /dark: missing token .*matrix-color-fill-0/);

    token.dark.value = '{action-color-secondary}';
    updated.get('action-color-secondary').dark.value = '{action-color-primary}';
    assert.throws(() => renderColors(updated), /dark: cyclic reference/);

    token.dark = { value: '{overlay-color-backdrop}', opacity: 0.1 };
    assert.throws(() => renderColors(updated), /existing alpha/);

    token.dark = { value: '{color-neutral-0}', opacity: 0.24 };
    assert.match(
        renderColors(updated).css,
        /color-mix\(in srgb, var\(--color-neutral-0\) 24%, transparent\)/
    );
});

test('Status imports the shared colors without overriding them', () => {
    const styles = readFileSync(
        new URL('../src/components/Status/vars.css', import.meta.url),
        'utf8'
    );

    assert.doesNotMatch(styles, /--status-color-/);
    assert.match(styles, /--status-geometry-height-20/);
});

test('reads fresh values in the requested scope and reports missing styles', () => {
    const token = 'chart-color-primary';
    const target = {
        color: ' #0B6B60 ',
        ownerDocument: {
            defaultView: {
                getComputedStyle(element) {
                    assert.equal(element, target);

                    return {
                        getPropertyValue(name) {
                            assert.equal(name, '--chart-color-primary');

                            return element.color;
                        },
                    };
                },
            },
        },
    };

    assert.equal(colorVar(token), 'var(--chart-color-primary)');
    assert.throws(() => getColor(token), /browser document/);
    assert.equal(getColor(token, target), '#0B6B60');

    target.color = 'rgb(0, 100, 80)';
    assert.equal(getColor(token, target), target.color);

    target.color = '';
    assert.throws(() => getColor(token, target), /colors.css/);
});

test('component styles use registered colors and preserve global theme selectors', () => {
    const components = new URL('../src/components/', import.meta.url);

    for (const file of readdirSync(components, { recursive: true })) {
        if (!/\.(?:css|tsx)$/.test(file) || file.endsWith('.test.tsx')) {
            continue;
        }

        const source = readFileSync(new URL(file.replaceAll('\\', '/'), components), 'utf8');

        assert.doesNotMatch(source, /#[\da-f]{3,8}\b|\b(?:rgba?|hsla?)\(/i, file);

        if (file.endsWith('.module.css')) {
            assert.doesNotMatch(
                source,
                /@import [^;]*styles\/(?:theme|variables|colors)\.css/,
                file
            );
        }

        for (const [, token] of source.matchAll(/var\(--((?:color-|[a-z]+-color-)[\w-]+)\)/g)) {
            assert.ok(registry.has(token), `${file} references unknown token ${token}`);
        }
    }
});

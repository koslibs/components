import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

import Ajv from 'ajv';
import { visit } from 'jsonc-parser';

import schema from '../tokens/color.schema.json' with { type: 'json' };

const validate = new Ajv({ allErrors: true }).compile(schema);

const groups = [
    'neutral',
    'gold',
    'orange',
    'typography',
    'action',
    'border',
    'status',
    'input',
    'plate',
    'overlay',
    'skeleton',
    'chart',
];

export function parseGroup(source, file) {
    // JSON.parse silently keeps the last value when a key is repeated.
    const keys = [];

    visit(source, {
        onObjectBegin() {
            keys.push(new Set());
        },
        onObjectProperty(name) {
            const current = keys.at(-1);

            if (current.has(name)) {
                throw new Error(`${file}: duplicate key ${name}`);
            }

            current.add(name);
        },
        onObjectEnd() {
            keys.pop();
        },
    });

    const tokens = JSON.parse(source);

    if (!validate(tokens)) {
        const messages = validate.errors.map(
            ({ instancePath, message }) => `${instancePath} ${message}`
        );

        throw new Error(`${file}: ${messages.join(', ')}`);
    }

    return tokens;
}

export function readRegistry(directory) {
    const registry = new Map();
    const files = readdirSync(directory).filter((file) => file.endsWith('.json'));

    for (const file of files) {
        if (!groups.includes(file.slice(0, -5))) {
            throw new Error(`Unexpected UI color group: ${file}`);
        }
    }

    for (const group of groups) {
        const file = `${group}.json`;
        const tokens = parseGroup(readFileSync(join(directory, file), 'utf8'), file);
        const prefix = ['neutral', 'gold', 'orange'].includes(group)
            ? `color-${group}-`
            : `${group}-color-`;

        for (const [name, token] of Object.entries(tokens)) {
            if (registry.has(name) || !name.startsWith(prefix)) {
                throw new Error(`${file}: duplicate or misplaced token ${name}`);
            }

            registry.set(name, token);
        }
    }

    return registry;
}

function reference(value) {
    return value.startsWith('{') ? value.slice(1, -1) : undefined;
}

function checkReferences(registry, theme) {
    const opacities = new Map();
    const path = new Set();

    function resolve(name) {
        if (opacities.has(name)) {
            return opacities.get(name);
        }

        if (path.has(name)) {
            throw new Error(`${theme}: cyclic reference ${[...path, name].join(' -> ')}`);
        }

        const color = registry.get(name)?.[theme];

        if (!color) {
            throw new Error(`${theme}: missing token ${[...path, name].join(' -> ')}`);
        }

        path.add(name);

        const target = reference(color.value);
        const baseAlpha = color.value === 'transparent' ? 0 : 1;
        const alpha = target ? resolve(target) : baseAlpha;

        if (alpha !== 1 && color.opacity !== undefined) {
            throw new Error(`${theme}: ${name} cannot override an existing alpha channel`);
        }

        path.delete(name);
        opacities.set(name, color.opacity ?? alpha);

        return opacities.get(name);
    }

    for (const name of registry.keys()) {
        resolve(name);
    }
}

function cssColor({ value, opacity = 1 }) {
    const target = reference(value);

    if (target) {
        const variable = `var(--${target})`;

        return opacity === 1
            ? variable
            : `color-mix(in srgb, ${variable} ${Number((opacity * 100).toFixed(8))}%, transparent)`;
    }

    if (opacity === 1) {
        return value.toLowerCase();
    }

    const rgb = value
        .slice(1)
        .match(/../g)
        .map((part) => parseInt(part, 16));

    return `rgba(${rgb.join(', ')}, ${opacity})`;
}

export function renderColors(registry) {
    const rules = [];

    // Aliases must be declared again at each theme boundary, including nested themes.
    for (const theme of ['light', 'dark']) {
        checkReferences(registry, theme);

        const selector = theme === 'light' ? '    :root,\n    .koslibs-light' : '    .koslibs-dark';
        const declarations = Array.from(
            registry,
            ([name, token]) => `        --${name}: ${cssColor(token[theme])};`
        );

        rules.push(`${selector} {\n${declarations.join('\n')}\n    }`);
    }

    const header = '/* Generated from tokens/colors by npm run tokens:generate. */';
    const names = Array.from(registry.keys(), (name) => `    | '${name}'`);

    return {
        css: `${header}\n@layer koslibs {\n${rules.join('\n\n')}\n}\n`,
        types: `${header}\nexport type ColorToken =\n${names.join('\n')};\n`,
    };
}

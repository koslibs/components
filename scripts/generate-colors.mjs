import { existsSync, readFileSync, watch, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { readRegistry, renderColors } from './color-registry.mjs';

const directory = fileURLToPath(new URL('../tokens/colors/', import.meta.url));

function generate() {
    const registry = readRegistry(directory);
    const { css, types } = renderColors(registry);

    for (const [file, content] of [
        ['src/styles/colors.css', css],
        ['src/tokens/colors.ts', types],
    ]) {
        const path = new URL(`../${file}`, import.meta.url);

        if (existsSync(path) && readFileSync(path, 'utf8').replaceAll('\r\n', '\n') === content) {
            continue;
        }

        if (process.argv.includes('--check')) {
            throw new Error(`${file} is outdated. Run npm run tokens:generate.`);
        }

        writeFileSync(path, content);
    }

    console.info(`Validated ${registry.size} color tokens in Light and Dark.`);
}

generate();

if (process.argv.includes('--watch')) {
    let timer;

    watch(directory, () => {
        clearTimeout(timer);
        timer = setTimeout(() => {
            try {
                generate();
            } catch (error) {
                console.error(error.message);
            }
        }, 100);
    });
}

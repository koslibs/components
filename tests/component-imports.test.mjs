import assert from 'node:assert/strict';
import { access } from 'node:fs/promises';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import { importCases } from './imports/cases.mjs';
import { createImportFixture, readBundle, unusedMarker } from './imports/fixture.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));

test('public component imports', async (context) => {
    const fixture = await createImportFixture(root, importCases);
    context.after(fixture.cleanup);

    await context.test(
        'component and token subpaths provide JS and declarations',
        async (subcontext) => {
            for (const component of fixture.components) {
                await subcontext.test(component.name, async () => {
                    await access(component.module);
                    await access(component.types);
                });
            }
        }
    );

    await context.test(
        'public stylesheet exports resolve to existing files',
        async (subcontext) => {
            for (const style of fixture.styles) {
                await subcontext.test(style.name, async () => {
                    await access(style.module);
                });
            }
        }
    );

    for (const scenario of importCases) {
        const name = scenario.name ?? scenario.component;

        await context.test(name, async () => {
            const bundle = await readBundle(fixture.output(name));

            for (const kind of ['js', 'css', 'assets']) {
                assert.doesNotMatch(
                    bundle[kind],
                    unusedMarker,
                    `${name}: unrelated component ${kind} must be absent`
                );

                for (const pattern of scenario.includes?.[kind] ?? []) {
                    assert.match(
                        bundle[kind],
                        pattern,
                        `${name}: expected ${kind} matching ${pattern}`
                    );
                }

                for (const pattern of scenario.excludes?.[kind] ?? []) {
                    assert.doesNotMatch(
                        bundle[kind],
                        pattern,
                        `${name}: unexpected ${kind} matching ${pattern}`
                    );
                }
            }
        });
    }
});

import base from '@koslibs/configs/eslint';
import react from '@koslibs/configs/eslint/react';
import strictReact from '@koslibs/configs/eslint/react-strict';

const strictFiles = [
    'src/components/Chips/**/*.{ts,tsx}',
    'src/components/Switch/**/*.{ts,tsx}',
    'src/components/Datepicker/utils/parse-date*.{ts,tsx}',
    'src/components/Datepicker/docs/datepicker.docs.tsx',
    'src/components/Datepicker/docs/datepicker-documentation.tsx',
    'tests/component-imports.test.mjs',
    'tests/imports/*.mjs',
];

export default [
    { ignores: ['storybook-static/**', 'coverage/**'] },
    ...base,
    react,
    ...strictReact.map((config) => ({ ...config, files: strictFiles })),
    {
        files: ['**/*.ts', '**/*.tsx'],
        languageOptions: { globals: { VoidFunction: 'readonly' } },
    },
];

import base from '@koslibs/configs/eslint';
import react from '@koslibs/configs/eslint/react';
import strictReact from '@koslibs/configs/eslint/react-strict';

const strictFiles = [
    'src/components/Button/button.tsx',
    'src/components/IconButton/**/*.{ts,tsx}',
    'src/components/Dropzone/**/*.{ts,tsx}',
    'src/components/Plate/**/*.{ts,tsx}',
    'src/components/Modal/modal.tsx',
    'src/components/Popover/popover.tsx',
    'src/components/Sidepanel/sidepanel.tsx',
    'src/components/Space/space.tsx',
    'src/components/Spinner/spinner.tsx',
    'src/components/Skeleton/*.{ts,tsx}',
    'src/components/Status/status.tsx',
    'src/components/Tabs/tabs.tsx',
    'src/components/Chips/**/*.{ts,tsx}',
    'src/components/Switch/**/*.{ts,tsx}',
    'src/components/Typography/**/*.{ts,tsx}',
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

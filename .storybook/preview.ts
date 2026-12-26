import type { Preview } from '@koslibs/builder/storybook';

import '../src/styles/theme.css';
import './preview.css';

const preview: Preview = {
    globalTypes: {
        theme: {
            description: 'Тема Koslibs',
            toolbar: {
                icon: 'paintbrush',
                items: [
                    { value: 'light', title: 'Light' },
                    { value: 'dark', title: 'Dark' },
                ],
                dynamicTitle: true,
            },
        },
    },
    initialGlobals: { theme: 'light' },
    decorators: [
        (Story, context) => {
            // Portals mount under body, outside the story root.
            document.documentElement.classList.toggle(
                'koslibs-dark',
                context.globals.theme === 'dark'
            );

            return Story();
        },
    ],
    parameters: {
        controls: { expanded: true },
        options: { storySort: { order: ['Начало работы', 'Components'] } },
    },
};

export default preview;

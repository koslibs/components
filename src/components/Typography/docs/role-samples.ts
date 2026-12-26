import type { TypographyColor } from '../shared';

export const roleSamples = [
    ['primary', 'Poker results'],
    ['secondary', '12 480 рук'],
    ['tertiary', '5 минут назад'],
    ['link', 'Release notes'],
    ['positive', 'Сохранено'],
    ['negative', 'Сбой импорта'],
    ['attention', 'Есть заметка'],
    ['disabled', 'Экспорт'],
] as const satisfies ReadonlyArray<readonly [Exclude<TypographyColor, 'inherit'>, string]>;

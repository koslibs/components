import { Controls, Description, Primary, Source } from '@koslibs/builder/storybook/blocks';
import type { CSSProperties } from 'react';

import { TypographyText } from '../text';
import { TypographyTitle } from '../title';

import { TypographyExample } from './typography-example';
import { TypographyTheme } from './typography-theme';

import styles from './typography-documentation.module.css';

const usage = `import { TypographyText, TypographyTitle } from '@koslibs/components/Typography';

<TypographyTitle tag="h1" color="primary">Poker results</TypographyTitle>
<TypographyText color="tertiary">5 минут назад</TypographyText>
<a href="/release-notes">
    <TypographyText color="link" interactive>Release notes</TypographyText>
</a>
<TypographyText color="secondary" inverse>12 480 рук</TypographyText>`;

const sizes = [8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 20, 24, 28, 32] as const;
const weights = ['regular', 'medium', 'semibold', 'bold'] as const;
const longText =
    'История раздач помогает разбирать решения за столом, отслеживать результаты и сравнивать показатели игроков за выбранный период.';

export function TypographyDocumentation() {
    return (
        <>
            <Description />
            <Primary />
            <Controls />
            <TypographyTitle tag="h2" size={20}>
                Использование
            </TypographyTitle>
            <Source code={usage} language="tsx" />
            <TypographyText tag="p" size={14}>
                Text по умолчанию выводит span, 13 px regular. Доступны также p, div и li. Title по
                умолчанию использует 28 px bold. Передайте tag от h1 до h6 или div независимо от
                размера. Для обоих компонентов цвет по умолчанию наследуется от родителя. Оставляйте
                inherit у подписей внутри кнопок.
            </TypographyText>
            <TypographyText tag="p" size={14}>
                Тему задаёт ближайший контейнер с классом koslibs-light или koslibs-dark. Флаг
                inverse выбирает контрастный вариант указанной роли в этой теме. Вместо прежнего
                color="inverse" используйте color="primary" inverse.
            </TypographyText>
            <TypographyText tag="p" size={14}>
                Флаг interactive включает смену цвета при наведении и нажатии. Действие задаёт сама
                ссылка или кнопка. Оба флага по умолчанию выключены. У inherit нет собственного
                цвета, у disabled есть только состояние покоя.
            </TypographyText>
            <TypographyExample
                name="colors"
                title="Цвета и состояния"
                description="Наведите курсор на текст примера и удерживайте кнопку мыши. Наведите на образец цвета, чтобы увидеть имя токена."
            >
                <TypographyTheme theme="light" />
                <TypographyTheme theme="dark" />
            </TypographyExample>
            <TypographyText tag="p" size={14}>
                Text поддерживает размеры 8, 9, 10, 11, 12, 13, 14, 15, 16, 18 и 20 px. Для Title
                доступны 13, 14, 16, 20, 24, 28 и 32 px. Начертания слева направо — regular (400),
                medium (500), semibold (600) и bold (700).
            </TypographyText>
            <TypographyExample
                name="font-primary"
                title="Основной шрифт"
                description="По умолчанию используется локальный Inter. Переменная --font-primary наследуется от контейнера: переопределите её, чтобы использовать другой шрифт в отдельном блоке или во всём приложении."
            >
                <TypographyText color="primary">Inter — основной шрифт библиотеки</TypographyText>
                <div style={{ '--font-primary': 'Georgia, serif' } as CSSProperties}>
                    <TypographyText color="primary">
                        Georgia — шрифт этого контейнера
                    </TypographyText>
                </div>
            </TypographyExample>
            <TypographyExample
                name="figma-presets"
                title="Шкала Inter"
                description="14 размеров и четыре начертания. Для 18 px используйте Text. Высота строки определяется шрифтом, как Auto в Figma."
            >
                <div className={styles.scale}>
                    {sizes.map((size) => (
                        <div className={styles.sizeRow} key={size}>
                            <TypographyText color="secondary" monospaceNumbers>
                                {size} px
                            </TypographyText>
                            {weights.map((weight) =>
                                size === 24 || size === 28 || size === 32 ? (
                                    <TypographyTitle
                                        tag="div"
                                        size={size}
                                        weight={weight}
                                        key={weight}
                                    >
                                        Aa Бб
                                    </TypographyTitle>
                                ) : (
                                    <TypographyText size={size} weight={weight} key={weight}>
                                        Aa Бб
                                    </TypographyText>
                                )
                            )}
                        </div>
                    ))}
                </div>
            </TypographyExample>
            <TypographyExample
                name="numbers-and-caps"
                title="Цифры и верхний регистр"
                description="monospaceNumbers включает табличные цифры Inter для выравнивания показателей. caps меняет только визуальный регистр текста."
            >
                <TypographyText caps weight="bold" color="primary">
                    Session summary
                </TypographyText>
                <div style={{ display: 'grid', justifyItems: 'end', width: 100 }}>
                    <TypographyText monospaceNumbers color="primary">
                        111.11
                    </TypographyText>
                    <TypographyText monospaceNumbers color="primary">
                        888.88
                    </TypographyText>
                </div>
            </TypographyExample>
            <TypographyExample
                name="row-limit"
                title="Ограничение строк"
                description="rowLimit ограничивает отображение до 1, 2 или 3 строк и добавляет многоточие. Полный текст остаётся в DOM. Родитель должен ограничивать ширину."
            >
                {([1, 2, 3] as const).map((rowLimit) => (
                    <div key={rowLimit} style={{ width: 240, maxWidth: '100%' }}>
                        <TypographyText color="secondary">rowLimit={rowLimit}</TypographyText>
                        <TypographyText tag="p" color="primary" rowLimit={rowLimit}>
                            {longText}
                        </TypographyText>
                    </div>
                ))}
            </TypographyExample>
        </>
    );
}

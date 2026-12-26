import {
    Controls,
    Description,
    Primary,
    Source,
    Unstyled,
} from '@koslibs/builder/storybook/blocks';

import { ComponentDocs } from '../../../docs/component-docs';
import { TypographyText } from '../../Typography/text';
import { TypographyTitle } from '../../Typography/title';
import changelog from '../CHANGELOG.md?raw';
import styles from '../index.module.css?raw';

import { PlateActions } from './plate-actions';
import { PlateControls } from './plate-controls';
import { PlateLayout } from './plate-layout';
import { PlateViews } from './plate-views';

const usage = `import { Plate } from '@koslibs/components/Plate';
import { Button } from '@koslibs/components/Button';
import { CloseCircleIcon } from '@koslibs/icons/CloseCircleIcon';

export function RatesError({ onRetry }: { onRetry: () => void }) {
    return (
        <Plate
            view="negative"
            title="Не удалось обновить курсы"
            leftAddons={<CloseCircleIcon />}
            buttons={
                <Button size={32} view="secondary" onClick={onRetry}>
                    Повторить
                </Button>
            }
        >
            Показаны сохранённые значения.
        </Plate>
    );
}`;

const controlled = `import { useState } from 'react';
import { Plate } from '@koslibs/components/Plate';

export function RatesInfo() {
    const [folded, setFolded] = useState(true);

    const handleToggle = (nextFolded: boolean) => {
        setFolded(nextFolded);
    };

    return (
        <Plate title="Как учитываются курсы валют" foldable folded={folded} onToggle={handleToggle}>
            Результаты используют сохранённые курсы на дату турнира.
        </Plate>
    );
}`;

export function PlateDocs() {
    return (
        <ComponentDocs
            componentName="Plate"
            documentation={
                <>
                    <Description />
                    <Primary />
                    <Controls />
                    <TypographyTitle tag="h2" size={20}>
                        Виды сообщений
                    </TypographyTitle>
                    <TypographyText tag="p" size={14}>
                        Сверху вниз показаны common, positive, negative, attention и custom. Рамка и
                        левый значок используют акцент. Для времени изменения или других
                        дополнительных сведений задайте contentColor="secondary".
                    </TypographyText>
                    <Unstyled>
                        <PlateViews />
                    </Unstyled>
                    <TypographyTitle tag="h2" size={20}>
                        Форма и текст
                    </TypographyTitle>
                    <TypographyText tag="p" size={14}>
                        При rounded={'{false}'} рамка превращается в полосу слева. Убрать её можно
                        через border={'{false}'}. Заголовок и пояснение можно передавать по
                        отдельности. titleView="light" уменьшает заголовок до 14 px.
                    </TypographyText>
                    <TypographyText tag="p" size={14}>
                        По умолчанию ширина текста ограничена 560 px. rowLimit оставляет от одной до
                        трёх строк. Инструкцию по исправлению ошибки оставляйте целиком. Вариант
                        custom использует пару Status info. Цвета можно заменить через background и
                        borderColor. Тень S включается через shadow.
                    </TypographyText>
                    <Unstyled>
                        <PlateLayout />
                    </Unstyled>
                    <TypographyTitle tag="h2" size={20}>
                        Действия
                    </TypographyTitle>
                    <TypographyText tag="p" size={14}>
                        Передайте значок в leftAddons, действия справа в buttons, а нижний ряд в
                        subAddons. В контейнере 320 px кнопка справа переносится под пояснение.
                        Попробуйте Retry или Подробнее.
                    </TypographyText>
                    <Unstyled>
                        <PlateActions />
                    </Unstyled>
                    <Source language="tsx" code={usage} />
                    <TypographyTitle tag="h2" size={20}>
                        Сворачивание и закрытие
                    </TypographyTitle>
                    <TypographyText tag="p" size={14}>
                        Когда есть и заголовок, и описание, foldable включает переключение по
                        заголовку и стрелке. Скрываются описание и нижние действия. В первом примере
                        начальное состояние задано через defaultFolded. Во втором приложение
                        обновляет folded через onToggle. В третьем hasCloser позволяет закрыть
                        сообщение и вызывает onClose. Для повторного показа смонтируйте Plate
                        заново.
                    </TypographyText>
                    <TypographyText tag="p" size={14}>
                        Сворачивание имеет приоритет над закрытием. Оставляйте важные ошибки
                        видимыми до устранения. Наведите курсор на кнопку, нажмите её или перейдите
                        к ней клавишей Tab, чтобы проверить состояния.
                    </TypographyText>
                    <Unstyled>
                        <PlateControls />
                    </Unstyled>
                    <Source language="tsx" code={controlled} />
                </>
            }
            changelog={changelog}
            cssSources={[{ name: 'Plate/index.module.css', content: styles }]}
        />
    );
}

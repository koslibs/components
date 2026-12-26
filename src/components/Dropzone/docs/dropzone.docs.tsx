import {
    Controls,
    Description,
    Primary,
    Source,
    Unstyled,
} from '@koslibs/builder/storybook/blocks';

import { ComponentDocs } from '../../../docs/component-docs';
import buttonColors from '../../Button/colors.module.css?raw';
import { TypographyText } from '../../Typography/text';
import { TypographyTitle } from '../../Typography/title';
import changelog from '../CHANGELOG.md?raw';
import styles from '../index.module.css?raw';

import { DropzoneNarrow } from './dropzone-narrow';
import { DropzoneStates } from './dropzone-states';
import { DropzoneWithValidation } from './dropzone-with-validation';
import validationSource from './dropzone-with-validation.tsx?raw';

const usage = validationSource.replace("from '..'", "from '@koslibs/components/Dropzone'");

export function DropzoneDocs() {
    return (
        <ComponentDocs
            componentName="Dropzone"
            documentation={
                <>
                    <Description />
                    <Primary />
                    <Controls />
                    <TypographyTitle tag="h2" size={20}>
                        Выбор файлов
                    </TypographyTitle>
                    <TypographyText tag="p" size={14}>
                        onFiles получает весь массив File[] в исходном порядке. accept и multiple
                        управляют системным диалогом. При переносе файлов эти настройки не
                        ограничивают выбор. Отмена диалога не вызывает onFiles. Тот же файл можно
                        выбрать повторно.
                    </TypographyText>
                    <TypographyTitle tag="h2" size={20}>
                        Проверка в приложении
                    </TypographyTitle>
                    <TypographyText tag="p" size={14}>
                        Попробуйте перетащить TXT вместе с файлом другого формата. В этом примере
                        приложение принимает до 10 подходящих файлов TXT или CSV размером до 20 МБ
                        каждый. Оно задаёт результат через title и причины отказа через error.
                        Следующий выбор обновляет оба значения.
                    </TypographyText>
                    <Unstyled>
                        <DropzoneWithValidation />
                    </Unstyled>
                    <Source code={usage} language="tsx" />
                    <TypographyTitle tag="h2" size={20}>
                        Подсказка при переносе
                    </TypographyTitle>
                    <TypographyText tag="p" size={14}>
                        Необязательный getDragError получает DataTransfer при dragenter и dragover.
                        Непустая строка включает drag-reject. Без сообщения действует drag-active.
                        До отпускания файлов браузер может скрывать имена и размеры. Проверяйте весь
                        выбор в onFiles, который вызывается и после drag-reject. При выходе за
                        границу снова видна внешняя ошибка или подсказка.
                    </TypographyText>
                    <TypographyTitle tag="h2" size={20}>
                        Состояния в Light и Dark
                    </TypographyTitle>
                    <TypographyText tag="p" size={14}>
                        Для проверки используйте Playground и WithValidation. При блокировке выбор и
                        перенос отключены. Переключатель темы Storybook меняет цвета всех примеров.
                    </TypographyText>
                    <Unstyled>
                        <DropzoneStates />
                    </Unstyled>
                    <TypographyTitle tag="h2" size={20}>
                        Узкий контейнер · 320 px
                    </TypographyTitle>
                    <TypographyText tag="p" size={14}>
                        Зона занимает ширину контейнера. Минимальная высота 200 px, отступы 24 px,
                        интервал 12 px. Длинные названия переносятся на новую строку. На сенсорном
                        экране используйте кнопку.
                    </TypographyText>
                    <Unstyled>
                        <DropzoneNarrow />
                    </Unstyled>
                </>
            }
            changelog={changelog}
            cssSources={[
                { name: 'Dropzone/index.module.css', content: styles },
                { name: 'Button/colors.module.css', content: buttonColors },
            ]}
        />
    );
}

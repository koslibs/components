import {
    Controls,
    Description,
    Primary,
    Source,
    Unstyled,
} from '@koslibs/builder/storybook/blocks';

import { ComponentDocs } from '../../../docs/component-docs';
import buttonColors from '../../Button/colors.module.css?raw';
import buttonVars from '../../Button/vars.css?raw';
import spinner from '../../Spinner/index.module.css?raw';
import spinnerVars from '../../Spinner/vars.css?raw';
import { TypographyText } from '../../Typography/text';
import { TypographyTitle } from '../../Typography/title';
import changelog from '../CHANGELOG.md?raw';
import componentStyles from '../index.module.css?raw';
import variables from '../vars.css?raw';

import { IconButtonSizes } from './icon-button-sizes';
import { IconButtonStates } from './icon-button-states';

const usage = `import { IconButton } from '@koslibs/components/IconButton';
import { ChevronRightIcon, FlagFilledIcon, TickCircleIcon } from '@koslibs/icons';

<>
    <IconButton Icon={ChevronRightIcon} view="secondary" shape="rounded" title="Следующая раздача" />
    <IconButton Icon={TickCircleIcon} view="status" tone="positive" size={32} title="Открыть разбор" />
    <IconButton Icon={FlagFilledIcon} view="status" tone="attention" selected size={28} title="Снять отметку для разбора" />
</>`;

export function IconButtonDocs() {
    return (
        <ComponentDocs
            componentName="IconButton"
            documentation={
                <>
                    <Description />
                    <Primary />
                    <Controls exclude={['selected']} />
                    <TypographyTitle tag="h2" size={20}>
                        Использование
                    </TypographyTitle>
                    <TypographyText tag="p" size={14}>
                        Передайте компонент в Icon и название действия в title. Иконка получает
                        ширину и высоту от кнопки, а цвет наследует через currentColor. По умолчанию
                        кнопка имеет тип button и размер 40 × 40 px.
                    </TypographyText>
                    <Source code={usage} language="tsx" />
                    <TypographyTitle tag="h2" size={20}>
                        Размеры и формы
                    </TypographyTitle>
                    <TypographyText tag="p" size={14}>
                        Верхний ряд показывает rectangular с радиусом 8 px, нижний — rounded.
                        Размеры значков слева направо составляют 16, 18, 18, 20, 24, 24, 28 и 32 px.
                    </TypographyText>
                    <Unstyled>
                        <IconButtonSizes />
                    </Unstyled>
                    <TypographyTitle tag="h2" size={20}>
                        Состояния в Light и Dark
                    </TypographyTitle>
                    <TypographyText tag="p" size={14}>
                        Наведите курсор на кнопку в колонке «Обычная» и зажмите её. Базовые варианты
                        используют цвета Button. Для status укажите tone. При наведении к фону
                        добавляется 6% цвета иконки, при нажатии — 12%. При загрузке Spinner
                        сохраняет исходный цвет иконки.
                    </TypographyText>
                    <Unstyled>
                        <IconButtonStates />
                    </Unstyled>
                    <TypographyText tag="p" size={14}>
                        В последней строке selected выделяет флаг на золотистом фоне. Переключить
                        выделение можно в истории Selected. Этот параметр доступен только для status
                        с тоном attention. В Dark при наведении и нажатии значок темнеет, в Light
                        сохраняет цвет.
                    </TypographyText>
                </>
            }
            changelog={changelog}
            cssSources={[
                { name: 'IconButton/index.module.css', content: componentStyles },
                { name: 'IconButton/vars.css', content: variables },
                { name: 'Button/colors.module.css', content: buttonColors },
                { name: 'Button/vars.css', content: buttonVars },
                { name: 'Spinner/index.module.css', content: spinner },
                { name: 'Spinner/vars.css', content: spinnerVars },
            ]}
        />
    );
}

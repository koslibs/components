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
import componentStyles from '../index.module.css?raw';
import variables from '../vars.css?raw';

import { SwitchSettingExample } from './switch-setting-example';

const example = `import { Switch } from '@koslibs/components/Switch';
import { TypographyText } from '@koslibs/components/Typography';

<label className={styles.row}>
    <TypographyText size={14}>Hide hands without actions</TypographyText>
    <Switch defaultChecked />
</label>`;

export function SwitchDocs() {
    return (
        <ComponentDocs
            componentName="Switch"
            documentation={
                <>
                    <Description />
                    <Primary />
                    <Controls />
                    <TypographyTitle tag="h2" size={20}>
                        Строка настройки
                    </TypographyTitle>
                    <TypographyText tag="p" size={14}>
                        Оберните текст и Switch в label, чтобы переключение работало по нажатию на
                        всю строку. Расположите подпись слева, Switch справа, оставьте между ними 12
                        px. Длинная подпись переносится, переключатель сохраняет размер 40 × 24 px.
                        Пояснение к настройке разместите под строкой.
                    </TypographyText>
                    <Unstyled>
                        <SwitchSettingExample defaultChecked />
                    </Unstyled>
                    <Source code={example} language="tsx" />
                    <TypographyTitle tag="h2" size={20}>
                        Управление значением
                    </TypographyTitle>
                    <TypographyText tag="p" size={14}>
                        defaultChecked задаёт начальное значение. Для управляемого Switch передайте
                        checked и обновляйте его в onChange по event.currentTarget.checked. Space
                        переключает значение с клавиатуры. disabled сохраняет положение ползунка и
                        блокирует переключение, в том числе через подпись.
                    </TypographyText>
                </>
            }
            changelog={changelog}
            cssSources={[
                { name: 'Switch/index.module.css', content: componentStyles },
                { name: 'Switch/vars.css', content: variables },
            ]}
        />
    );
}

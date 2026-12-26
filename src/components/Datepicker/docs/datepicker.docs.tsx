import { ComponentDocs } from '../../../docs/component-docs';
import scrollbarStyles from '../../../styles/scrollbar.module.css?raw';
import buttonColors from '../../Button/colors.module.css?raw';
import buttonStyles from '../../Button/index.module.css?raw';
import buttonVariables from '../../Button/vars.css?raw';
import inputStyles from '../../Input/index.module.css?raw';
import inputVariables from '../../Input/vars.css?raw';
import popoverStyles from '../../Popover/index.module.css?raw';
import popoverVariables from '../../Popover/vars.css?raw';
import typographyStyles from '../../Typography/index.module.css?raw';
import typographyVariables from '../../Typography/vars.css?raw';
import changelog from '../CHANGELOG.md?raw';
import componentStyles from '../index.module.css?raw';
import panelStyles from '../panel.module.css?raw';
import variables from '../vars.css?raw';

import { DatepickerDocumentation } from './datepicker-documentation';

export function DatepickerDocs() {
    return (
        <ComponentDocs
            componentName="Datepicker"
            documentation={<DatepickerDocumentation />}
            changelog={changelog}
            cssSources={[
                { name: 'styles/scrollbar.module.css', content: scrollbarStyles },
                { name: 'Datepicker/index.module.css', content: componentStyles },
                { name: 'Datepicker/panel.module.css', content: panelStyles },
                { name: 'Datepicker/vars.css', content: variables },
                { name: 'Input/index.module.css', content: inputStyles },
                { name: 'Input/vars.css', content: inputVariables },
                { name: 'Button/index.module.css', content: buttonStyles },
                { name: 'Button/colors.module.css', content: buttonColors },
                { name: 'Button/vars.css', content: buttonVariables },
                { name: 'Popover/index.module.css', content: popoverStyles },
                { name: 'Popover/vars.css', content: popoverVariables },
                { name: 'Typography/index.module.css', content: typographyStyles },
                { name: 'Typography/vars.css', content: typographyVariables },
            ]}
        />
    );
}

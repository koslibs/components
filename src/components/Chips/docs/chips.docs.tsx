import { ComponentDocs } from '../../../docs/component-docs';
import typographyStyles from '../../Typography/index.module.css?raw';
import typographyPresets from '../../Typography/preset.module.css?raw';
import typographyVariables from '../../Typography/vars.css?raw';
import changelog from '../CHANGELOG.md?raw';
import componentStyles from '../index.module.css?raw';
import variables from '../vars.css?raw';

import { ChipsDocumentation } from './chips-documentation';

export function ChipsDocs() {
    return (
        <ComponentDocs
            componentName="Chips"
            documentation={<ChipsDocumentation />}
            changelog={changelog}
            cssSources={[
                { name: 'Chips/index.module.css', content: componentStyles },
                { name: 'Chips/vars.css', content: variables },
                { name: 'Typography/index.module.css', content: typographyStyles },
                { name: 'Typography/preset.module.css', content: typographyPresets },
                { name: 'Typography/vars.css', content: typographyVariables },
            ]}
        />
    );
}

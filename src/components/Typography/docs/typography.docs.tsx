import { ArgTypes } from '@koslibs/builder/storybook/blocks';

import { ComponentDocs } from '../../../docs/component-docs';
import theme from '../../../styles/theme.css?raw';
import changelog from '../CHANGELOG.md?raw';
import colors from '../colors.module.css?raw';
import typographyStyles from '../index.module.css?raw';
import presets from '../preset.module.css?raw';
import { TypographyText } from '../text';
import { TypographyTitle } from '../title';
import variables from '../vars.css?raw';

import { TypographyDocumentation } from './typography-documentation';

export function TypographyDocs() {
    return (
        <ComponentDocs
            componentName="Typography"
            documentation={<TypographyDocumentation />}
            props={
                <>
                    <TypographyTitle tag="h3" size={16}>
                        Typography.Text
                    </TypographyTitle>
                    <ArgTypes of={TypographyText} />
                    <TypographyTitle tag="h3" size={16}>
                        Typography.Title
                    </TypographyTitle>
                    <ArgTypes of={TypographyTitle} />
                </>
            }
            changelog={changelog}
            cssSources={[
                { name: 'Typography/colors.module.css', content: colors },
                { name: 'Typography/index.module.css', content: typographyStyles },
                { name: 'Typography/preset.module.css', content: presets },
                { name: 'Typography/vars.css', content: variables },
                { name: 'styles/theme.css', content: theme },
            ]}
        />
    );
}

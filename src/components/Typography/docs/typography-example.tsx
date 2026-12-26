import { Unstyled } from '@koslibs/builder/storybook/blocks';
import type { ReactNode } from 'react';

import { TypographyText } from '../text';
import { TypographyTitle } from '../title';

type TypographyExampleProps = {
    name: string;
    title: string;
    description: string;
    children: ReactNode;
};

export function TypographyExample({ name, title, description, children }: TypographyExampleProps) {
    return (
        <section id={name} style={{ marginTop: 'var(--size-32)' }}>
            <TypographyTitle tag="h2" size={20}>
                {title}
            </TypographyTitle>
            <TypographyText tag="p" size={14}>
                {description}
            </TypographyText>
            <Unstyled>
                <div
                    style={{ display: 'grid', gap: 'var(--size-16)', marginTop: 'var(--size-16)' }}
                >
                    {children}
                </div>
            </Unstyled>
        </section>
    );
}

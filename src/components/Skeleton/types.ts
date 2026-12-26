import type { HTMLAttributes } from 'react';

export type SkeletonProps = Omit<
    HTMLAttributes<HTMLDivElement>,
    'children' | 'dangerouslySetInnerHTML'
> & {
    /**
     * Включает пульсацию.
     * @default true
     */
    animated?: boolean;

    /**
     * Заливка для контрастной поверхности.
     * @default false
     */
    inverse?: boolean;

    /**
     * Skeleton не содержит дочерних элементов.
     */
    children?: never;

    /**
     * Идентификатор корневого элемента для тестов.
     */
    dataTestId?: string;
};

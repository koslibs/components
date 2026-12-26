import {
    PlusIcon,
    ChevronLeftIcon,
    ChevronRightIcon,
    ChevronDoubleLeftIcon,
    ChevronDoubleRightIcon,
    UploadTrayIcon,
    PenIcon,
    CrossIcon,
    CopyIcon,
    DotsIcon,
    TickCircleIcon,
    NoteFilledIcon,
    SparklesIcon,
    DangerTriangleIcon,
    ChartLineIcon,
    TargetIcon,
    CardsIcon,
    PlayIcon,
    FlagIcon,
    FlagFilledIcon,
} from '@koslibs/icons';

import { IconButton, type IconButtonProps } from '..';

const icons = {
    PlusIcon,
    ChevronLeftIcon,
    ChevronRightIcon,
    ChevronDoubleLeftIcon,
    ChevronDoubleRightIcon,
    UploadTrayIcon,
    PenIcon,
    CrossIcon,
    CopyIcon,
    DotsIcon,
    TickCircleIcon,
    NoteFilledIcon,
    SparklesIcon,
    DangerTriangleIcon,
    ChartLineIcon,
    TargetIcon,
    CardsIcon,
    PlayIcon,
    FlagIcon,
    FlagFilledIcon,
};

export const iconNames = Object.keys(icons);

export type IconButtonPlaygroundProps = Omit<IconButtonProps, 'Icon'> & {
    Icon?: keyof typeof icons;
};

export function IconButtonPlayground({
    Icon: iconName = 'PlusIcon',
    view,
    tone = 'positive',
    selected,
    ...props
}: IconButtonPlaygroundProps) {
    const Icon = icons[iconName];

    if (view !== 'status') {
        return <IconButton {...props} Icon={Icon} view={view} />;
    }

    if (tone === 'attention') {
        return <IconButton {...props} Icon={Icon} view="status" tone={tone} selected={selected} />;
    }

    return <IconButton {...props} Icon={Icon} view="status" tone={tone} />;
}

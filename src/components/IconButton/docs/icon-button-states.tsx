import {
    ChartLineIcon,
    ChevronRightIcon,
    CrossIcon,
    DangerTriangleIcon,
    DotsIcon,
    FlagFilledIcon,
    CardsIcon,
    NoteFilledIcon,
    PenIcon,
    UploadTrayIcon,
    PlusIcon,
    SparklesIcon,
    TargetIcon,
    TickCircleIcon,
} from '@koslibs/icons';
import { Fragment } from 'react';

import { TypographyText } from '../../Typography/text';
import { TypographyTitle } from '../../Typography/title';

import { IconButton, type IconButtonProps } from '..';

import styles from './examples.module.css';

const base: IconButtonProps[] = [
    { view: 'primary', Icon: PlusIcon, title: 'Добавить профиль' },
    { view: 'secondary', Icon: ChevronRightIcon, title: 'Следующая раздача' },
    { view: 'accent', Icon: UploadTrayIcon, title: 'Импортировать' },
    { view: 'outlined', Icon: PenIcon, title: 'Редактировать' },
    { view: 'transparent', Icon: CrossIcon, title: 'Закрыть' },
    { view: 'text', Icon: DotsIcon, title: 'Другие действия' },
];

const status: IconButtonProps[] = [
    { view: 'status', tone: 'positive', Icon: TickCircleIcon, title: 'Открыть разбор' },
    { view: 'status', tone: 'attention', Icon: NoteFilledIcon, title: 'Изменить заметку' },
    { view: 'status', tone: 'purple', Icon: SparklesIcon, title: 'Открыть разбор с ИИ' },
    { view: 'status', tone: 'neutral', Icon: TickCircleIcon, title: 'Посмотреть архивный разбор' },
    {
        view: 'status',
        tone: 'negative',
        Icon: DangerTriangleIcon,
        title: 'Посмотреть ошибку импорта',
    },
    { view: 'status', tone: 'info', Icon: ChartLineIcon, title: 'Проверить ход импорта' },
    { view: 'status', tone: 'teal', Icon: TargetIcon, title: 'Открыть оценку' },
    { view: 'status', tone: 'sand', Icon: CardsIcon, title: 'Выбрать улицу' },
    {
        view: 'status',
        tone: 'attention',
        selected: true,
        Icon: FlagFilledIcon,
        title: 'Снять отметку для разбора',
    },
];

const groups = [
    { name: 'Базовые варианты', size: 40, examples: base },
    { name: 'Статусные кнопки', size: 32, examples: status },
] as const;

export function IconButtonStates() {
    return (
        <div className={styles.groups}>
            {groups.map(({ name, size, examples }) => (
                <section key={name}>
                    <TypographyTitle tag="h3" size={16}>
                        {name}
                    </TypographyTitle>
                    <div className={styles.states}>
                        {['Вариант', 'Обычная', 'Недоступна', 'Загрузка'].map((heading) => (
                            <TypographyText key={heading} color="secondary" size={13}>
                                {heading}
                            </TypographyText>
                        ))}
                        {examples.map((example) => {
                            const label = example.selected
                                ? 'selected'
                                : (example.tone ?? example.view);

                            return (
                                <Fragment key={label}>
                                    <TypographyText size={14}>{label}</TypographyText>
                                    <IconButton {...example} size={size} />
                                    <IconButton {...example} size={size} disabled />
                                    <IconButton {...example} size={size} loading />
                                </Fragment>
                            );
                        })}
                    </div>
                </section>
            ))}
        </div>
    );
}

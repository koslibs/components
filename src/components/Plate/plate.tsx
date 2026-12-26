import { ChevronDownIcon } from '@koslibs/icons/ChevronDownIcon';
import { CrossIcon } from '@koslibs/icons/CrossIcon';
import cn from 'classnames';
import {
    forwardRef,
    useId,
    useState,
    type CSSProperties,
    type HTMLAttributes,
    type ReactNode,
} from 'react';

import { IconButton } from '../IconButton';
import { TypographyText, type TextProps } from '../Typography/text';

import '../../styles/theme.css';

import styles from './index.module.css';

export type PlateProps = Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'onToggle'> & {
    /** Назначение сообщения. По умолчанию common. */
    view?: 'common' | 'positive' | 'negative' | 'attention' | 'custom';
    /** Скруглить углы на 8 px. По умолчанию true. */
    rounded?: boolean;
    /** Рамка по периметру или полоса слева у прямоугольной плашки. По умолчанию true. */
    border?: boolean;
    /** Фон для custom. По умолчанию используется пара Status info. */
    background?: string;
    /** Цвет рамки и левого значка для custom. */
    borderColor?: string;
    /** Добавить тень S. По умолчанию выключена. */
    shadow?: boolean;
    /** Заголовок. При включённом сворачивании переключает видимость содержимого. */
    title?: ReactNode;
    /** Жирный заголовок 16 px или обычный 14 px. По умолчанию bold. */
    titleView?: 'bold' | 'light';
    /** Текст или содержимое сообщения. */
    children?: ReactNode;
    /** Для дополнительных сведений, например времени изменения, используйте secondary. */
    contentColor?: 'primary' | 'secondary';
    /** Максимум строк пояснения. По умолчанию текст виден целиком. */
    rowLimit?: TextProps['rowLimit'];
    /** Ограничить ширину заголовка и текста до 560 px. По умолчанию true. */
    limitContentWidth?: boolean;
    /** Значок слева в области 32 × 32 px. */
    leftAddons?: ReactNode;
    /** Действия под содержимым. Скрываются вместе с текстом. */
    subAddons?: ReactNode;
    /** Действия справа. При нехватке места переносятся под сообщение. */
    buttons?: ReactNode;
    /** Разрешить сворачивание при наличии заголовка и содержимого. Имеет приоритет над hasCloser. */
    foldable?: boolean;
    /** Управляемое состояние. true скрывает содержимое. */
    folded?: boolean;
    /** Начальное состояние без folded. По умолчанию сообщение раскрыто. */
    defaultFolded?: boolean;
    /** Вызывается с новым значением folded по нажатию заголовка или стрелки. */
    onToggle?: (folded: boolean) => void;
    /** Показать кнопку закрытия необязательного сообщения. */
    hasCloser?: boolean;
    /** Уведомить приложение о закрытии сообщения. */
    onClose?: () => void;
    /** Идентификатор для тестов. */
    dataTestId?: string;
};

function hasContent(value: ReactNode): boolean {
    if (Array.isArray(value)) {
        return value.some(hasContent);
    }

    if (typeof value === 'string') {
        return value.trim().length > 0;
    }

    return value !== undefined && value !== null && typeof value !== 'boolean';
}

export const Plate = forwardRef<HTMLDivElement, PlateProps>(
    (
        {
            view = 'common',
            rounded = true,
            border = true,
            shadow = false,
            background,
            borderColor,
            title,
            titleView = 'bold',
            children,
            contentColor = 'primary',
            rowLimit,
            limitContentWidth = true,
            leftAddons,
            subAddons,
            buttons,
            foldable = false,
            folded,
            defaultFolded = false,
            onToggle,
            hasCloser = false,
            onClose,
            dataTestId,
            className,
            style,
            ...props
        },
        ref
    ) => {
        const [internalFolded, setInternalFolded] = useState(defaultFolded);
        const [closed, setClosed] = useState(false);

        const toggleId = useId();

        const hasTitle = hasContent(title);
        const hasDescription = hasContent(children);
        const canFold = foldable && hasTitle && hasDescription;
        const isFolded = canFold && (folded ?? internalFolded);
        const Heading = canFold ? 'label' : 'div';

        const handleToggle = () => {
            if (folded === undefined) {
                setInternalFolded(!isFolded);
            }

            onToggle?.(!isFolded);
        };

        const handleClose = () => {
            setClosed(true);
            onClose?.();
        };

        if (closed) {
            return null;
        }

        const customStyle =
            view === 'custom'
                ? ({
                      '--plate-background': background,
                      '--plate-accent': borderColor,
                      ...style,
                  } as CSSProperties)
                : style;

        return (
            <div
                {...props}
                ref={ref}
                className={cn(
                    styles.component,
                    styles[view],
                    {
                        [styles.rounded]: rounded,
                        [styles.border]: border,
                        [styles.shadow]: shadow,
                        [styles.limited]: limitContentWidth,
                    },
                    className
                )}
                style={customStyle}
                data-test-id={dataTestId}
            >
                {hasContent(leftAddons) && <div className={styles.addon}>{leftAddons}</div>}
                <div className={styles.body}>
                    <div className={styles.message}>
                        {hasTitle && (
                            <Heading
                                className={styles.title}
                                htmlFor={canFold ? toggleId : undefined}
                            >
                                <TypographyText
                                    className={styles[titleView]}
                                    size={titleView === 'bold' ? 16 : 14}
                                    weight={titleView === 'bold' ? 'bold' : 'regular'}
                                >
                                    {title}
                                </TypographyText>
                            </Heading>
                        )}
                        {!isFolded && hasDescription && (
                            <TypographyText
                                tag="div"
                                size={14}
                                rowLimit={rowLimit}
                                className={cn(styles.description, {
                                    [styles.secondary]: contentColor === 'secondary',
                                })}
                            >
                                {children}
                            </TypographyText>
                        )}
                        {!isFolded && hasContent(subAddons) && (
                            <div className={cn(styles.actions, styles.bottom)}>{subAddons}</div>
                        )}
                    </div>
                    {hasContent(buttons) && <div className={styles.actions}>{buttons}</div>}
                </div>
                {canFold ? (
                    <IconButton
                        id={toggleId}
                        Icon={ChevronDownIcon}
                        view="transparent"
                        size={32}
                        className={cn(styles.control, { [styles.expanded]: !isFolded })}
                        onClick={handleToggle}
                        dataTestId={dataTestId ? `${dataTestId}-toggle` : undefined}
                    />
                ) : (
                    hasCloser && (
                        <IconButton
                            Icon={CrossIcon}
                            view="transparent"
                            size={32}
                            className={styles.control}
                            onClick={handleClose}
                            dataTestId={dataTestId ? `${dataTestId}-close` : undefined}
                        />
                    )
                )}
            </div>
        );
    }
);

Plate.displayName = 'Plate';

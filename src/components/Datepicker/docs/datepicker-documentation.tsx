import { Controls, Description, Primary, Unstyled } from '@koslibs/builder/storybook/blocks';

import { TypographyText } from '../../Typography/text';
import { TypographyTitle } from '../../Typography/title';

import { Datepicker, DatepickerPanel } from '..';

import styles from './examples.module.css';

const example = `import { Datepicker, DatepickerPanel } from '@koslibs/components/Datepicker';

const handlePeriodChange = (_, { value }) => setPeriod(value);

const handlePeriodClear = () => setPeriod(null);

const handleDateChange = (_, { value }) => saveDate(value);

<Datepicker
    mode="range"
    value={period}
    onChange={handlePeriodChange}
    clear
    onClear={handlePeriodClear}
/>

<DatepickerPanel defaultValue="2026-10-25" onChange={handleDateChange} />`;

const popoverExample = `import { useState } from 'react';
import { DatepickerPopover } from '@koslibs/components/Datepicker';

function DateFilter() {
    const [anchorElement, setAnchorElement] = useState<HTMLButtonElement | null>(null);
    const [open, setOpen] = useState(false);

    const handleOpen = () => setOpen(true);

    const handleClose = () => setOpen(false);

    return (
        <>
            <button type="button" ref={setAnchorElement} onClick={handleOpen}>
                Choose a date
            </button>
            <DatepickerPopover
                anchorElement={anchorElement}
                open={open}
                defaultValue="2026-10-25"
                onChange={handleClose}
                onClose={handleClose}
            />
        </>
    );
}`;

export function DatepickerDocumentation() {
    return (
        <>
            <Description />
            <TypographyText tag="p" size={14}>
                Основан на{' '}
                <a href="https://www.figma.com/design/t0Rt80WSw13rbT7CWvB4Nn/kosti4eg?node-id=2670-23276">
                    документации Datepicker в Figma
                </a>
                . По умолчанию одиночный выбор, primary, size=40, внешний label. Фиксированные
                английские подписи и неделя с понедельника.
            </TypographyText>
            <Primary />
            <div className={styles.scroll}>
                <Controls />
            </div>
            <TypographyTitle tag="h2" size={20}>
                Значения и подтверждение
            </TypographyTitle>
            <TypographyText tag="p" size={14}>
                В single значение — строка YYYY-MM-DD или null; в range — {'{ from, to }'} или null,
                обе границы включены. onChange получает событие кнопки Apply и {'{ value }'}. До
                Apply календарь и ручной ввод меняют только черновик. Cancel, Escape и закрытие
                снаружи отменяют его. В поле дата отображается как DD/MM/YYYY.
            </TypographyText>
            <pre className={styles.scroll}>
                <code>{example}</code>
            </pre>
            <TypographyTitle tag="h2" size={20}>
                Поповер со своим триггером
            </TypographyTitle>
            <TypographyText tag="p" size={14}>
                DatepickerPopover привязывается к anchorElement. Приложение задаёт open и решает,
                когда закрыть поповер. Apply передаёт выбранную дату через onChange. Клик снаружи,
                Escape и Cancel вызывают onClose, а для Cancel и Escape внутри панели можно передать
                отдельный onCancel. При закрытии черновик сбрасывается. При использовании
                defaultValue применённая дата хранится внутри компонента между открытиями.
            </TypographyText>
            <pre className={styles.scroll}>
                <code>{popoverExample}</code>
            </pre>
            <TypographyTitle tag="h2" size={20}>
                Парсинг машинных значений
            </TypographyTitle>
            <TypographyText tag="p" size={14}>
                parseDate(value: string) возвращает Date или null. parseDateRange(value: string)
                возвращает {'{ from: Date, to: Date }'} или null. Экспорты доступны из
                @koslibs/components/Datepicker и корня библиотеки. Принимаются только YYYY-MM-DD и
                YYYY-MM-DD/YYYY-MM-DD соответственно, годы 0001–9999. Несуществующие даты, обратные
                диапазоны и отображаемые подписи возвращают null. Каждая граница создаётся
                независимо на начало календарного дня в локальной временной зоне. Если временная
                зона пропустила день целиком, парсер возвращает null вместо переноса на соседнюю
                дату.
            </TypographyText>
            <pre className={styles.scroll}>
                <code>{`import { parseDate, parseDateRange } from '@koslibs/components/Datepicker';

parseDate('2026-12-08'); // Local Date: 8 Dec 2026
parseDateRange('2026-12-08/2026-12-21'); // { from: Date, to: Date }
parseDateRange('week'); // null`}</code>
            </pre>
            <TypographyTitle tag="h2" size={20}>
                Ручной ввод
            </TypographyTitle>
            <TypographyText tag="p" size={14}>
                Вводите YYYY-MM-DD в панели. Несуществующая дата, неполный ввод или конец раньше
                начала показывают ошибку и блокируют Apply. Пустое значение также нельзя применить;
                для очистки используйте clear у внешнего поля. Поддерживаются годы 0001–9999.
            </TypographyText>
            <TypographyTitle tag="h2" size={20}>
                Самостоятельная панель
            </TypographyTitle>
            <TypographyText tag="p" size={14}>
                DatepickerPanel поддерживает те же mode, value, defaultValue и onChange. onCancel
                отменяет черновик; встроенная панель остаётся видимой. Для подтверждения и отмены
                используются кнопки Apply и Cancel.
            </TypographyText>
            <Unstyled>
                <div className={styles.panels}>
                    <DatepickerPanel defaultValue="2026-10-25" />
                    <DatepickerPanel
                        mode="range"
                        defaultValue={{ from: '2026-12-28', to: '2027-01-04' }}
                    />
                </div>
            </Unstyled>
            <TypographyTitle tag="h2" size={20}>
                Выбор диапазона и навигация
            </TypographyTitle>
            <TypographyText tag="p" size={14}>
                Первый клик задаёт начало, наведение показывает preview, второй клик завершает
                диапазон. Клик раньше начала переносит начало; одинаковые даты задают один день.
                После полного диапазона следующий клик начинает новый. Левая колонка месяцев и
                календарь синхронизированы в обе стороны: прокрутка любой колонки перемещает и
                другую. Клик месяца переносит календарь к его началу. Колесо, трекпад, касание и
                полосы прокрутки перемещают месяцы непрерывно. Слева единое окно плавно показывает
                видимую часть календаря, включая части месяцев и переход года, и удерживается около
                центра списка. Левая колонка выше календаря на --datepicker-months-extra-height
                (36px). Заголовок дней недели неподвижен. Выбранные даты при прокрутке сохраняются.
                Сегодняшняя дата отдельно не выделяется. Высота календарного окна настраивается
                переменной --datepicker-range-calendar-height (по умолчанию 420px).
            </TypographyText>
            <TypographyTitle tag="h2" size={20}>
                Размеры и состояния поля
            </TypographyTitle>
            <Unstyled>
                <div className={styles.fields}>
                    {[40, 48, 56, 64, 72].map((size) => (
                        <Datepicker
                            key={size}
                            size={size as 40 | 48 | 56 | 64 | 72}
                            label={`Size ${size}`}
                            defaultValue="2026-10-25"
                        />
                    ))}
                    <Datepicker
                        label="Inner label"
                        labelView="inner"
                        size={56}
                        view="secondary"
                        clear
                        defaultValue="2026-10-25"
                    />
                    <Datepicker label="Disabled" disabled defaultValue="2026-10-25" />
                    <Datepicker label="Read only" readOnly defaultValue="2026-10-25" />
                    <Datepicker label="Error" error="Check the date" hint="YYYY-MM-DD" hasOutline />
                </div>
            </Unstyled>
            <TypographyTitle tag="h2" size={20}>
                Управление, очистка и формы
            </TypographyTitle>
            <TypographyText tag="p" size={14}>
                value управляет применённой датой, defaultValue включает внутреннее состояние.
                open/defaultOpen/onOpenChange управляют раскрытием. Очистка вызывает только onClear;
                при управляемом value обновите его в обработчике. name отправляет YYYY-MM-DD, а в
                range — name.from и name.to. Пустые значения отправляются пустыми строками,
                disabled-поля не отправляются. Нативный reset восстанавливает defaultValue
                неуправляемого поля.
            </TypographyText>
            <TypographyText tag="p" size={14}>
                Поддерживаются обычные кнопки, Tab/Enter/Space и Escape для отмены. Специальная
                навигация по дням с клавиатуры, API локализации и ограничение отдельных дат не
                предусмотрены.
            </TypographyText>
        </>
    );
}

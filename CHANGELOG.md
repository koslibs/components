# @koslibs/components

## 3.3.0

### Minor Changes

- [`94459d7`](https://github.com/koslibs/components/commit/94459d79e4f26b668568065335027e04bcf272d5) Thanks [@holypower777](https://github.com/holypower777)! - Добавлен `Plate` для контекстных сообщений в Light и Dark. Поддерживаются пять видов оформления, значок, действия, сворачивание и закрытие. В узком контейнере кнопки автоматически переносятся под текст.

## 3.2.0

### Minor Changes

- [`70061ce`](https://github.com/koslibs/components/commit/70061ceda2906f18017cebce974eb10c37415074) Thanks [@holypower777](https://github.com/holypower777)! - Добавлен `Dropzone` для выбора и перетаскивания файлов в Light и Dark. `onFiles` передаёт все файлы приложению для проверки. Через `error` приложение показывает ошибку, а через необязательный `getDragError` — подсказку во время переноса.

## 3.1.0

### Minor Changes

- [`b8ace1d`](https://github.com/koslibs/components/commit/b8ace1dc9f7ecc1a224e43e52bd364b785d29dca) Thanks [@holypower777](https://github.com/holypower777)! - Добавлен `IconButton` для Light и Dark. Кнопка принимает SVG-компонент через `Icon` и поддерживает восемь размеров, две формы, шесть базовых вариантов и восемь пар цветов Status. Для `tone="attention"` доступно выделение через `selected`.

## 3.0.0

### Major Changes

- [`dbb55cd`](https://github.com/koslibs/components/commit/dbb55cdb3df9b138d495d7a1141bad56c7032a2c) Thanks [@holypower777](https://github.com/holypower777)! - Компоненты используют общие токены Light и Dark. Удалены прежние локальные переменные цветов. Примеры замены есть в README и историях компонентов. В Storybook добавлены переключатель темы и таблицы значений Light и Dark.

    У Status доступны пять смысловых ролей цвета. Skeleton поддерживает inverse. При блокировке всех вкладок Tabs сохраняет индикатор выбора.

    Для разработки и Storybook обновлены `@koslibs/icons` до 1.10.0 и зависимости инструментов сборки и проверок. Диапазон совместимых версий иконок для приложений остался `^1.6.0`.

- [`dbb55cd`](https://github.com/koslibs/components/commit/dbb55cdb3df9b138d495d7a1141bad56c7032a2c) Thanks [@holypower777](https://github.com/holypower777)! - TypographyText и TypographyTitle используют восемь ролей цвета в Light и Dark. Добавлены флаги inverse и interactive. Вместо `color="inverse"` используйте `color="primary" inverse`.

    Замените CSS-переменные `--typography-{role}-color` на `--typography-color-{role}` для primary, secondary, positive и negative. Вместо `--typography-inverse-color` используйте `--typography-color-primary-inverse`.

### Minor Changes

- [`dbb55cd`](https://github.com/koslibs/components/commit/dbb55cdb3df9b138d495d7a1141bad56c7032a2c) Thanks [@holypower777](https://github.com/holypower777)! - Добавлены общие цвета Light и Dark, импорт `@koslibs/components/colors.css` и типизированные `ColorToken`, `colorVar`, `getColor` из `@koslibs/components/tokens`. Переменные также доступны через `variables.css` и `theme.css`.

## 2.1.0

### Minor Changes

- [#24](https://github.com/koslibs/components/pull/24) [`b3174cb`](https://github.com/koslibs/components/commit/b3174cbbe6ee6bef6d5f8eda5491407f7e6096dd) Thanks [@holypower777](https://github.com/holypower777)! - Добавлен Switch по макету Figma. Поддерживаются управляемое и начальное значение, переключение через label и клавиатуру, состояния Hover и Disabled. Добавлены документация и примеры Storybook.

## 2.0.0

### Major Changes

- [#23](https://github.com/koslibs/components/pull/23) [`bdf1f93`](https://github.com/koslibs/components/commit/bdf1f93885ee661daeb2c61b48ac7bef302f2d89) Thanks [@holypower777](https://github.com/holypower777)! - Chips: единый составной API через дочерние Chip и React Context для одиночного и множественного выбора. Удалены items и типы ChipsItem, ChipsChangePayload. Для миграции создавайте Chip через children; обработчики типизируйте через ChipsSingleProps или ChipsMultipleProps. В одиночном режиме onChange получает событие input/Apply и payload { value, label }, в multiselect обычных чипов — событие checkbox и { value: string[] }.

    Удалены проп `form` и обработка `form.reset()` в Chips. Для сброса выбора обновляйте управляемый `value` из приложения.

    Добавлены type="date-single" для даты и type="date-range" для включительного диапазона с подтверждением Apply. Отдельного свойства mode у Chip нет. Документация и Storybook обновлены, добавлен пример миграции на 2.0.

    Chips.view="primary" | "secondary" задаёт оформление всей группы через Context, включая календарные чипы. По умолчанию используется жёлтый primary; secondary добавляет нейтральную заливку и состояния hover, active и disabled по макету. Выбор и открытый черновик сохраняются при смене view.

    Datepicker: экспортированы строгие parseDate и parseDateRange для преобразования машинных строк в независимые локальные Date. Некорректные значения и отсутствующие в локальной временной зоне дни возвращают null.

    Для кода этой задачи включён согласованный preset react-strict из @koslibs/configs 3.1.0, включая примеры и проверки. Типы props размещены рядом с компонентами, JSX-примеры и форматтеры разнесены по файлам; правила разработки закреплены в AGENTS.md.

    `@koslibs/icons` теперь peer dependency с диапазоном `^1.6.0`. Компоненты используют версию иконок приложения. Для разработки закреплена версия `1.6.0`.

    Обновлён @koslibs/builder с 3.0.0 до 4.0.0, включая переход Storybook на 11.0.3. @koslibs/configs остаётся на актуальной версии 3.1.0.

## 1.19.0

### Minor Changes

- [#22](https://github.com/koslibs/components/pull/22) [`0a705c8`](https://github.com/koslibs/components/commit/0a705c882c901841c80288c7aebd4201721681c9) Thanks [@holypower777](https://github.com/holypower777)! - Добавлен DatepickerPopover для подключения к своему триггеру и внешнего управления видимостью календаря.

## 1.18.0

### Minor Changes

- [#21](https://github.com/koslibs/components/pull/21) [`0c010e3`](https://github.com/koslibs/components/commit/0c010e36657f39517053465e5d4864936b11f164) Thanks [@holypower777](https://github.com/holypower777)! - Export `SelectSingleProps` and `SelectMultipleProps` from the package root and the `Select` entry point so consumers can type change handlers for either selection mode directly.

## 1.17.0

### Minor Changes

- [#20](https://github.com/koslibs/components/pull/20) [`ea31f0a`](https://github.com/koslibs/components/commit/ea31f0a1ece96d62c21f943de86459946fb1a5fe) Thanks [@holypower777](https://github.com/holypower777)! - Добавлен Chips: одиночный и множественный выбор, управляемые и внутренние значения, блокировка группы и пунктов, состояния из Figma с плавными переходами, перенос полных подписей, нативные формы, Storybook и публичные типы. All обрабатывается как обычный пункт.

## 1.16.0

### Minor Changes

- [#19](https://github.com/koslibs/components/pull/19) [`0f37bcd`](https://github.com/koslibs/components/commit/0f37bcdcecf865db07cd16ed4d711473b142b87c) Thanks [@holypower777](https://github.com/holypower777)! - Добавлены Datepicker и самостоятельная DatepickerPanel для выбора одной даты или включительного диапазона: ручной ввод, проверка дат, черновик с Apply/Cancel, непрерывная прокрутка календаря со связанной навигацией месяцев, формы и документация Storybook.

    Обновлён @koslibs/icons до 1.3.0: Datepicker использует CalendarIcon, ChevronLeftIcon и ChevronRightIcon из библиотеки. У полос прокрутки убраны кнопки-стрелки.

## 1.15.0

### Minor Changes

- [#18](https://github.com/koslibs/components/pull/18) [`d845497`](https://github.com/koslibs/components/commit/d845497056e4d88881bb25814102fe9fb4bb9e07) Thanks [@holypower777](https://github.com/holypower777)! - Добавлен Sidepanel.onExited?: VoidFunction для уведомления после анимации ухода и фактического закрытия dialog. При reduced motion callback вызывается сразу после закрытия. Повторное открытие отменяет прежнее завершение; первоначальное open=false, ререндер и принудительное размонтирование не вызывают callback. onClose остаётся запросом закрытия.

    Добавлены тесты закрытия, отмены, reduced motion и StrictMode, а также документация и пример удаления экземпляра панели менеджером приложения через onExited.

## 1.14.2

### Patch Changes

- [#17](https://github.com/koslibs/components/pull/17) [`b2d48a4`](https://github.com/koslibs/components/commit/b2d48a4827770b38f6320f3e760eb568b3cc6b1d) Thanks [@holypower777](https://github.com/holypower777)! - Исправлен Sidepanel Footer: primary и secondary принимают готовые JSX-элементы кнопок вместо типов компонентов. Пропсы, обработчики и ref кнопок задаются снаружи и сохраняются. primary остаётся обязательным, secondary — необязательным; gap, layout и sticky работают как прежде. Обновлены типы, Storybook и тесты.

## 1.14.1

### Patch Changes

- [`ea1a3d1`](https://github.com/koslibs/components/commit/ea1a3d1be5c397c4b5d56d761bef4abf8c885149) Thanks [@holypower777](https://github.com/holypower777)! - Обновлены @koslibs/builder и @koslibs/configs до 3.0.0, @koslibs/icons до 1.2.2. Обновлены транзитивные зависимости для устранения уязвимостей Happy DOM, Storybook, Vite и fast-uri. CI и release используют workflows configs v3.0.0. Тесты Modal, Sidepanel, Spinner и Typography адаптированы к jsdom без изменения API и поведения компонентов.

## 1.14.0

### Minor Changes

- [#16](https://github.com/koslibs/components/pull/16) [`45a76bb`](https://github.com/koslibs/components/commit/45a76bb4b230b95762017468d9497c37d63e2855) Thanks [@holypower777](https://github.com/holypower777)! - Tabs больше не скрывает ряд, когда все вкладки disabled: заголовки и счётчики остаются видимыми без активного индикатора. Удалён проп emptyState: уберите его из вызовов Tabs и отображайте пустое состояние данных в приложении. Без дочерних Tab компонент возвращает null. Добавлены регрессионные тесты и пример в Storybook.

## 1.13.0

### Minor Changes

- [#15](https://github.com/koslibs/components/pull/15) [`061457d`](https://github.com/koslibs/components/commit/061457d29c63e8fc4ad1929d7c7ca2b9fffae075) Thanks [@holypower777](https://github.com/holypower777)! - Установлен курсор `not-allowed` для disabled-состояний Button и Tab. У Input, Textarea и Select курсор применяется ко всему компоненту, включая внешние подписи и подсказки. У Select disabled имеет приоритет над readOnly.

    Добавлен Sidepanel: панель шириной 500 px с выездом и уходом справа, бекдропом Modal, Header с необязательным заголовком и hasCloser, прокручиваемым Content и Footer только для Button. Поддержаны строковая и вертикальная раскладки кнопок, управляемое закрытие, удержание и возврат фокуса, Portal и блокировка прокрутки до завершения анимации. Добавлены Storybook, типы, тесты и отдельный импорт.

    Общая блокировка прокрутки Modal и Sidepanel вынесена в src/utils/lock-scroll.ts. Она сохраняет положение страницы при временном снятии scrollbar-gutter, чтобы панель доходила до края окна.

    Пустой Header Sidepanel не занимает места. Скроллбар показывает только слайдер без стрелок и фона. Footer поддерживает sticky с дефолтом true; при false кнопки прокручиваются вместе с содержимым. Переключение режима выполнено через классы CSS Modules без служебного data-атрибута.

    Footer Sidepanel принимает компоненты ComponentType<ButtonProps>: обязательный primary справа и необязательный secondary слева. Внешний вид кнопок задаётся снаружи. gap принимает 12/16/24/32 с дефолтом 12; layout — start/end/center/space-between/column с дефолтом space-between.

## 1.12.0

### Minor Changes

- [#14](https://github.com/koslibs/components/pull/14) [`242a16c`](https://github.com/koslibs/components/commit/242a16ca5c8ba04bdfab319bf75752a9c4b62826) Thanks [@holypower777](https://github.com/holypower777)! - Добавлен проп `hasOutline` для Input, Textarea, Select и Collapse. Outline при фокусе и раскрытии Select теперь включается явно через `hasOutline={true}`; по умолчанию он выключен. Для отключения используется `hasOutline={false}`. Select передаёт настройку поисковому Input. В Storybook добавлены переключатели и примеры.

## 1.11.1

### Patch Changes

- [#13](https://github.com/koslibs/components/pull/13) [`02a80ad`](https://github.com/koslibs/components/commit/02a80ad207cb62f8084cacc343d5d1cb24861db2) Thanks [@holypower777](https://github.com/holypower777)! - Use @koslibs/builder 2 and @koslibs/configs 2 for development, builds and validation, and pin reusable Changeset and release workflows to configs v2.0.0.

    Update @koslibs/icons to 1.2.1.

## 1.11.0

### Minor Changes

- [#12](https://github.com/koslibs/components/pull/12) [`563c38f`](https://github.com/koslibs/components/commit/563c38f0dcaf306c4993e50d5e7f5e4ddd44368d) Thanks [@holypower777](https://github.com/holypower777)! - Добавлен Skeleton: CSS-пульсация с управлением через animated, настраиваемые размеры и скругление через стили, CSS-переменные фона, радиуса и длительности. Доступны ref, нативные атрибуты div, dataTestId, Storybook Docs и Playground.

## 1.10.0

### Minor Changes

- [#11](https://github.com/koslibs/components/pull/11) [`85e4c4b`](https://github.com/koslibs/components/commit/85e4c4b523847d339a773b63fcf7916098f28327) Thanks [@holypower777](https://github.com/holypower777)! - Добавлен Space для горизонтальной и вертикальной раскладки: обязательные size и children, единый положительный отступ из --size-\*, align, wrap и fullWidth. Компонент использует CSS gap, сохраняет прямые дочерние элементы и доступен через @koslibs/components/Space. Добавлены Storybook Docs и Playground.

## 1.9.0

### Minor Changes

- [#10](https://github.com/koslibs/components/pull/10) [`01aa734`](https://github.com/koslibs/components/commit/01aa734718eb2b649cc8ec361368b825fc8432d6) Thanks [@holypower777](https://github.com/holypower777)! - Добавлен Select по документации Figma: одиночный и множественный выбор, локальный поиск с внутренним состоянием запроса и сообщением при отсутствии совпадений, список на Popover, форма и примеры Storybook. Выбранные значения отображаются через запятую с однострочным многоточием. Выбранные строки отличаются от поиска и hover; внутренний label плавно перемещается по аналогии с Input. Очистка использует тонкий крестик 14×14 px с постоянным label «close».

## 1.8.0

### Minor Changes

- [#9](https://github.com/koslibs/components/pull/9) [`03ecceb`](https://github.com/koslibs/components/commit/03ecceb7d7f6831f6d4e6e85b80373aeb6ffd743) Thanks [@holypower777](https://github.com/holypower777)! - Добавлен Status: размеры 20/24/32/40, формы rectangular/rounded, восемь цветов,
  декоративные аддоны, подпись message, uppercase (по умолчанию false),
  сокращение подписи при ограничении ширины и Storybook Docs/Playground.

## 1.7.0

### Minor Changes

- [#8](https://github.com/koslibs/components/pull/8) [`5b8e35c`](https://github.com/koslibs/components/commit/5b8e35cdfc7d0586b93d986661ff0ddcafa97452) Thanks [@holypower777](https://github.com/holypower777)! - Добавлены Tabs и дочерний Tab по документации Figma: selectedId/defaultSelectedId,
  onChange(event, { selectedId }), размеры 40/48, счётчики, controlled/uncontrolled,
  плавное перемещение активного индикатора. Ряд вкладок должен помещаться в доступную
  ширину; горизонтальная прокрутка и перенос не поддерживаются. Содержимое выбранной вкладки
  отображается отдельно в приложении.
  В документации показаны props обоих компонентов: Tabs и Tab.
  Tab отображает кнопку вкладки; Tabs управляет общим состоянием через внутренний контекст.

    Текст Tabs, Button и Collapse использует общий TypographyText. Добавлен размер
    18 px для TypographyText; сохранены размеры текста. Все размеры Typography используют
    line-height: normal по документации Figma Auto. Удалены локальные переопределения
    высоты строки в Tabs, Button, Collapse, а также подписях, подсказках и счётчиках
    Input и Textarea.

    Добавлен импорт @koslibs/components/variables.css со шкалами --size-_ и
    --border-radius-_. Общая тема включает переменные автоматически; отступы и
    скругления компонентов используют эти шкалы. Использование и переопределение
    задокументированы в README и Storybook.

## 1.6.0

### Minor Changes

- [#7](https://github.com/koslibs/components/pull/7) [`4e937d7`](https://github.com/koslibs/components/commit/4e937d7e18b3c7d592e3b8cb161817d482bf2c55) Thanks [@holypower777](https://github.com/holypower777)! - Добавлен Textarea по документации Figma: primary/secondary, inner/outer label,
  Typography, hint/error, счётчик длины, очистка, autosize и вертикальный resize.
  Внутренний скроллбар оформлен без стрелок и фона, с тонким закруглённым ползунком.

## 1.5.0

### Minor Changes

- [#6](https://github.com/koslibs/components/pull/6) [`360f774`](https://github.com/koslibs/components/commit/360f7746facda771d84165a16caeb6fe56abcc4a) Thanks [@holypower777](https://github.com/holypower777)! - Добавлен Input по дизайну Figma с view primary/secondary, размерами 40–72,
  label внутри/снаружи, подсказками и ошибками, аддонами и очисткой.
  Размер по умолчанию — 40.
  Добавлен showValueLength для счётчика текущей длины и maxLength: внутри для inner,
  снаружи рядом с label для outer. Поддержаны ввод, очистка и сброс формы.
  Шрифт счётчика — 11 px; счётчик и label выровнены по базовой линии текста.
  Сообщение ошибки заменяет hint; без hint отображается только красная рамка.
  Поддержаны controlled/uncontrolled ввод, нативный ref и HTML-атрибуты,
  disabled/readOnly и сброс формы. Добавлены Storybook и отдельный импорт.
  Внутренний label поднимается при фокусе или заполнении поля; placeholder появляется
  при фокусе, а после blur пустого поля label возвращается в центр.
  Клики по отступам и декоративным аддонам фокусируют input, в том числе внутри
  контейнеров с tabIndex; интерактивные аддоны сохраняют собственный фокус.
  Формирование dataTestId частей Input и Modal унифицировано через общий внутренний
  хук useDataTestId; существующие идентификаторы и наследование в Modal сохранены.
  Убраны служебные ID сообщений и счётчика, автоматические aria-describedby и aria-invalid.
  Обновлена зависимость @koslibs/icons до 1.2.0. В примерах Input используется
  SearchIcon вместо локального SVG.

## 1.4.0

### Minor Changes

- [#5](https://github.com/koslibs/components/pull/5) [`68d3460`](https://github.com/koslibs/components/commit/68d34608d599582acf4115d31f64fb0168213edb) Thanks [@holypower777](https://github.com/holypower777)! - Перенесён Modal из GullEye core-components с Header, Content, Footer и Controls.
  Добавлены прямой импорт `@koslibs/components/Modal`, размеры 480/600/720/960/fullscreen,
  управляемое закрытие, блокировка прокрутки и поддержка вложенных окон.
  Docs содержат вкладки документации, Props, CSS-переменных и истории изменений,
  а также примеры длинного контента и Popover внутри нативного dialog.
  Блокировка прокрутки учитывает `scrollbar-gutter: stable`, чтобы контент страницы
  не смещался из-за двойной компенсации места под скроллбар.

    Modal синхронизирован с документацией Figma: типографика Header 20 px semibold /
    14 px regular, крестик 18 px в области 48 × 32 px, Header без нижнего и Footer
    без верхнего отступа. В строковых Controls две Button с block=true делят ширину
    одной строки поровну с учётом gap; column растягивает кнопки по ширине вертикально.

    Убран `Header.onClose`: крестик вызывает общий `Modal.onClose` через внутренний
    React Context. Вложенный Header использует обработчик ближайшего Modal;
    обработчик больше не нужно передавать отдельно в заголовок.

    Header, Content, Footer и Controls наследуют `Modal.dataTestId` с суффиксами
    `-header`, `-content`, `-footer`, `-controls`. Явный dataTestId части имеет приоритет;
    вложенные окна используют только свой базовый идентификатор.

    Добавлен отдельный Portal с `getPortalContainer`, `immediateMount`, ref на контейнер
    и немедленным монтированием по умолчанию (`immediateMount=true`). Значение false
    позволяет дождаться DOM-контейнера из ref. Modal и Popover используют
    общий Portal; прямой импорт доступен через `@koslibs/components/Portal`.

## 1.3.0

### Minor Changes

- [#4](https://github.com/koslibs/components/pull/4) [`b37f3b0`](https://github.com/koslibs/components/commit/b37f3b008be8ffea80908557c13ea77d6d55c792) Thanks [@holypower777](https://github.com/holypower777)! - Перенесён Collapse из core-components GullEye с отдельным импортом
  `@koslibs/components/Collapse`, внутренним и внешним управлением, сохранением
  содержимого, анимацией и поддержкой reduced motion. Проп `colors` убран:
  оформление кнопки настраивается через CSS-переменные. Добавлены документация
  с тремя вкладками, Playground и история компонента. Стрелка подключается
  отдельным импортом из `@koslibs/icons`.

    Подписи `collapsedLabel` и `expandedLabel` не имеют дефолтных значений.
    Добавлены `showRightChevron` (по умолчанию `true`) и `showLeftChevron`
    (по умолчанию `false`): можно независимо показывать шевроны или скрыть оба.
    Левый шеврон смотрит вправо в закрытом состоянии и вниз в раскрытом,
    правый сохраняет поворот вниз → вверх.

    Комментарии публичных пропсов приведены к единому многострочному формату JSDoc
    с отдельной строкой для `@default`.

## 1.2.0

### Minor Changes

- [#3](https://github.com/koslibs/components/pull/3) [`a618f52`](https://github.com/koslibs/components/commit/a618f526010adc6203a708e73fac3906b555ac78) Thanks [@holypower777](https://github.com/holypower777)! - Перенесён Popover из GullEye с отдельным импортом `@koslibs/components/Popover`,
  стилями, Docs и Playground. Сохранены управляемая видимость, позиционирование,
  ограничение размеров и способы закрытия. Портал и позиционирование адаптированы
  для самостоятельного использования в React 18 и 19.

    Popover управляет позицией и размерами и рендерит children напрямую. Оформление
    и прокрутка содержимого задаются вызывающим компонентом; colors и contentClassName
    не входят в API. Прежнее оформление Storybook-примеров сохранено в их содержимом.
    Тень задаёт сам Popover через CSS-переменную --popover-shadow.
    Offset по умолчанию равен `[0, 0]`, без смещения и зазора между якорем и содержимым.

    Документация каждого компонента собрана в его папке docs: stories, страницы Docs
    и стили примеров. Папки документации исключены из JS-сборки и деклараций npm-пакета.

## 1.1.0

### Minor Changes

- [#2](https://github.com/koslibs/components/pull/2) [`b09aeff`](https://github.com/koslibs/components/commit/b09aeffe06d9267aad1f689deb91a19412ff8448) Thanks [@holypower777](https://github.com/holypower777)! - Добавлен публичный Typography из GullEye: Text и Title, типы, CSS Modules,
  Docs и Playground. Импорт из `@koslibs/components/Typography` подключает
  только Typography и его стили.

    Исправлены отступы содержимого вкладок Docs и сдвиг страницы при появлении
    или исчезновении полосы прокрутки.

    Закреплены правила историй компонентов: запись добавляется только для изменённого
    компонента; общие изменения инфраструктуры и Storybook описываются в истории пакета.

    Добавлена общая тема с `--font-primary: 'Inter', sans-serif` и локальными
    WOFF2-файлами Inter. Typography и подпись Button подключают её автоматически;
    приложение может переопределить семейство шрифта через CSS.

## 1.0.0

### Major Changes

- [#1](https://github.com/koslibs/components/pull/1) [`8954b64`](https://github.com/koslibs/components/commit/8954b64becb19165000479731114463317438bcd) Thanks [@holypower777](https://github.com/holypower777)! - Первый стабильный выпуск 1.0.0 с Button и Spinner, перенесёнными из core-components GullEye.

    Компонент доступен через `import { Button } from '@koslibs/components/Button'` вместе с типом ButtonProps. Поддерживает шесть вариантов оформления, размеры 32–72, формы rectangular и rounded, левый и правый аддоны, подпись, полную ширину, disabled и loading. Сохранены ref, стандартные HTML-атрибуты и минимальное время отображения загрузки 500 мс.

    Spinner доступен отдельно через `import { Spinner } from '@koslibs/components/Spinner'` вместе с типом SpinnerProps. Поддерживает размеры 16, 24 и 48, управление видимостью, настройку цвета через style.color, className, id и dataTestId. Button использует этот же публичный Spinner для отображения загрузки.

    CSS Modules подключаются вместе с используемыми компонентами. Добавлены значения по умолчанию для CSS-переменных размеров, скруглений и шрифтов, чтобы компоненты работали без глобальных стилей GullEye. Отдельный импорт Spinner не включает Button и его стили. Для обоих компонентов в Storybook доступны Docs и Playground.

    Docs каждого компонента разделены на вкладки «Документация», «Разработчику» и «Обновления». Во вкладке разработчика доступны публичный импорт, Props и CSS-переменные из исходных стилей; обновления отображают CHANGELOG конкретного компонента.

    Проверка отдельных импортов разделена на общий fixture и декларативные сценарии: JS и типы всех публичных компонентов проверяются автоматически, библиотека собирается один раз, а выбранные production-потребители — одним запуском builder в независимых environments с общей установленной копией пакета и отдельными выходными папками.

## 0.1.0

### Minor Changes

- [`ee39a5b`](https://github.com/koslibs/components/commit/ee39a5bb32f94a3a76e4367ec6b14d9cbe4d41b2) Thanks [@holypower777](https://github.com/holypower777)! - Подготовлен каркас @koslibs/components для React 18/19 и TypeScript: сборка ESM, деклараций и CSS Modules через @koslibs/builder@1.0.0, общие настройки и release-инструменты @koslibs/configs@1.0.0, Storybook и workflow деплоя на GitHub Pages.

    Настроены отдельные импорты вида @koslibs/components/Button. Тест production-сборки проверяет, что в бандл потребителя входят выбранный компонент и его CSS, а независимые соседние компоненты исключаются. Добавлены CI, Changesets и документация по переносу компонентов и ведению их историй изменений. Runtime-компоненты будут перенесены отдельно.

Опубликованных версий пока нет. После первого релиза Changesets добавит сюда историю пакета.

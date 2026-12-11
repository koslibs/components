---
'@koslibs/components': major
---

Chips: единый составной API через дочерние Chip и React Context для одиночного и множественного выбора. Удалены items и типы ChipsItem, ChipsChangePayload. Для миграции создавайте Chip через children; обработчики типизируйте через ChipsSingleProps или ChipsMultipleProps. В одиночном режиме onChange получает событие input/Apply и payload { value, label }, в multiselect обычных чипов — событие checkbox и { value: string[] }.

Удалены проп `form` и обработка `form.reset()` в Chips. Для сброса выбора обновляйте управляемый `value` из приложения.

Добавлены type="date-single" для даты и type="date-range" для включительного диапазона с подтверждением Apply. Отдельного свойства mode у Chip нет. Документация и Storybook обновлены, добавлен пример миграции на 2.0.

Chips.view="primary" | "secondary" задаёт оформление всей группы через Context, включая календарные чипы. По умолчанию используется жёлтый primary; secondary добавляет нейтральную заливку и состояния hover, active и disabled по макету. Выбор и открытый черновик сохраняются при смене view.

Datepicker: экспортированы строгие parseDate и parseDateRange для преобразования машинных строк в независимые локальные Date. Некорректные значения и отсутствующие в локальной временной зоне дни возвращают null.

Для кода этой задачи включён согласованный preset react-strict из @koslibs/configs 3.1.0, включая примеры и проверки. Типы props размещены рядом с компонентами, JSX-примеры и форматтеры разнесены по файлам; правила разработки закреплены в AGENTS.md.

`@koslibs/icons` теперь peer dependency с диапазоном `^1.6.0`. Компоненты используют версию иконок приложения. Для разработки закреплена версия `1.6.0`.

Обновлён @koslibs/builder с 3.0.0 до 4.0.0, включая переход Storybook на 11.0.3. @koslibs/configs остаётся на актуальной версии 3.1.0.

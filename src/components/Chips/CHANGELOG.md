# Chips

## 2.0.0

### Изменено

- Chips использует единый составной API через дочерние Chip и React Context для одиночного и множественного выбора.
- ChipsProps объединяет ChipsSingleProps и ChipsMultipleProps. В одиночном режиме onChange получает событие input/Apply и { value, label }; в multiselect обычных чипов — событие checkbox и { value: string[] }.

### Добавлено

- Добавлен view="primary" | "secondary" для всей группы, включая календарные чипы. По умолчанию сохраняется жёлтый primary; secondary использует нейтральную заливку со своими hover, active и disabled-состояниями. Смена вида сохраняет выбор и черновик календаря.
- Добавлены type="date-single" для даты и type="date-range" для включительного диапазона в одиночном режиме. Режим календарного чипа определяется type, отдельного свойства mode нет.
- Применение через Apply передаёт строковое value и вычисленный label en-GB. Отмена, закрытие и disabled отбрасывают черновик.
- Поддерживаются вложенные компоненты, обёртки и React.memo. Добавлены публичные типы, документация, пример миграции на 2.0 и Storybook.

### Удалено

- Удалены items и типы ChipsItem, ChipsChangePayload. Вместо массива items передавайте дочерние Chip, в том числе в multiselect. Для типизации обработчиков используйте ChipsSingleProps и ChipsMultipleProps.
- Удалены проп `form` и обработка `form.reset()` в Chips. Для сброса выбора обновляйте управляемый `value` из приложения.

## 1.17.0

- Добавлен Chips с items формата `{ value, label, disabled? }` и режимом multiselect. Заголовок группы размещается снаружи в приложении.
- В одиночном режиме повторное нажатие сохраняет выбор; в multiselect пункты переключаются независимо. All является обычным значением без специального сброса.
- Поддерживаются value/defaultValue, onChange(event, { value }), disabled для группы и пунктов, ref, form и reset неуправляемой формы. Значения доступны через value/onChange.
- Реализованы default/hover/active/disabled для выбранных и невыбранных пунктов из Figma: 32px, Inter Regular 14/20, отступы 6/12px, pill, gap 8px.
- Фон и цвет текста плавно меняются за 100ms с ease-in-out, как у Button. При prefers-reduced-motion переходы отключены.
- Подписи сохраняются полностью, пункты переносятся на следующую строку. Добавлены CSS-переменные, Storybook, тесты и root/subpath-экспорты.

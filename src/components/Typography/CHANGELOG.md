# Typography

## 3.0.0

### Добавлено

- У `TypographyText` и `TypographyTitle` появились четыре роли цвета — `tertiary`,
  `link`, `attention` и `disabled`.
- Флаг `inverse` выбирает контрастный вариант цвета в текущей теме.
  Флаг `interactive` меняет цвет текста при наведении и нажатии.
  По умолчанию оба флага выключены. У `disabled` есть только состояние покоя.
- В Storybook добавлены примеры Light и Dark и переключатели `inverse` и `interactive`.
  Playground наследует тему из панели Storybook. В Controls можно задать тему отдельно для примера.

### Изменено

- Все восемь ролей используют общие токены Typography. Тему определяет ближайший
  контейнер с классом `koslibs-light` или `koslibs-dark`.
  По умолчанию текст наследует цвет родителя. Оба флага не влияют на `inherit`.

### Удалено

- Вместо `color="inverse"` используйте `color="primary" inverse`.
- Старые CSS-переменные удалены без алиасов. Для `primary`, `secondary`,
  `positive` и `negative` замените `--typography-{role}-color` на
  `--typography-color-{role}`. Вместо `--typography-inverse-color` используйте
  `--typography-color-primary-inverse`.

## 1.7.0

- В TypographyText добавлен размер 18 px для текста больших кнопок.
- Для всех размеров Text и Title высота строки задана внутри Typography как normal
  по документации Figma Auto. Удалена переменная --typography-line-height и её
  переопределения в компонентах библиотеки.

## 1.1.0

- Перенесён Typography из core-components GullEye: Text и Title с независимым
  выбором размера и HTML-тега, четырьмя начертаниями и шестью цветами.
- Сохранены caps, monospaceNumbers, ограничение до 1–3 строк, ref, стандартные
  HTML-атрибуты и dataTestId.
- Доступны `Typography.Text`, `Typography.Title`, именованные компоненты и типы
  через `@koslibs/components/Typography`.
- CSS Modules подключаются автоматически. Для отступов и семейства шрифта
  добавлены fallback-значения; глобальные стили GullEye не требуются.
- Inter включён в библиотеку как локальные WOFF2-файлы и подключается вместе
  со стилями. Общая переменная `--font-primary` задаёт `'Inter', sans-serif`
  по умолчанию и переопределяется в CSS приложения или контейнера.
- Перенесены Docs и Playground. Вкладка «Разработчику» содержит импорт, Props
  обоих компонентов и CSS-переменные.

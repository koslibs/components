---
"@koslibs/components": major
---

TypographyText и TypographyTitle используют восемь ролей цвета в Light и Dark. Добавлены флаги inverse и interactive. Вместо `color="inverse"` используйте `color="primary" inverse`.

Замените CSS-переменные `--typography-{role}-color` на `--typography-color-{role}` для primary, secondary, positive и negative. Вместо `--typography-inverse-color` используйте `--typography-color-primary-inverse`.

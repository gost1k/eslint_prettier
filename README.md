npm install -D eslint @eslint/js @typescript-eslint/eslint-plugin @typescript-eslint/parser eslint-plugin-vue eslint-plugin-prettier eslint-config-prettier
```bash
# Базовые правила ESLint для JavaScript. Содержит js.configs.recommended — набор общих правил (no-unused-vars, no-console и т.п.).
@eslint/js

# Парсер TypeScript. Позволяет ESLint разбирать .ts, .tsx и TypeScript-код внутри .vue.
@typescript-eslint/parser

# Дополнительные правила для TypeScript (no-explicit-any, no-unused-vars, strict-boolean-expressions и др.).
@typescript-eslint/eslint-plugin	

# Правила для Vue (структура SFC, директивы, компоненты). Включает vue-eslint-parser для разбора шаблонов.
eslint-plugin-vue	

# Подключает Prettier как правило ESLint: ESLint сообщает об ошибках форматирования. Пресет recommended уже содержит eslint-config-prettier.
eslint-plugin-prettier	

# Отключает правила ESLint, которые пересекаются с Prettier (кавычки, отступы, точки с запятой и т.д.).
eslint-config-prettier
```
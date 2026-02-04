import js from '@eslint/js'
import ts from '@typescript-eslint/eslint-plugin'
import tsParser from '@typescript-eslint/parser'
import vuePlugin from 'eslint-plugin-vue'
import vueParser from 'vue-eslint-parser'

export default [
  {
    ignores: ['node_modules/**', 'dist/**', '**/*.min.js']
  },
  // Базовые правила JavaScript из пакета @eslint/js
  // Автоматически включает recommended правила ESLint
  js.configs.recommended,

  // Конфигурация для TypeScript файлов
  {
    // Применяется к TypeScript и Vue файлам
    // Варианты: ['**/*.ts'] / ['**/*.{ts,tsx}'] / ['**/*.{ts,tsx,vue}']
    files: ['**/*.{ts,tsx}'],

    // Настройки языка
    languageOptions: {
      // Парсер для TypeScript
      // Варианты: tsParser / '@typescript-eslint/parser'
      parser: tsParser,

      // Настройки парсера
      parserOptions: {
        // Версия ECMAScript
        // Варианты: 'latest' / 2022 / 2021
        ecmaVersion: 'latest',

        // Тип исходного кода
        // Варианты: 'module' (ES6 модули) / 'script' (обычный скрипт)
        sourceType: 'module'
      }
    },

    // Подключаемые плагины
    plugins: {
      // Плагин для TypeScript
      '@typescript-eslint': ts
    },

    // Правила
    rules: {
      // Наследуем recommended правила TypeScript
      ...ts.configs.recommended.rules,

      // Правило для неиспользуемых переменных в TypeScript
      // Варианты: 'error' / 'warn' / 'off'
      '@typescript-eslint/no-unused-vars': 'warn'
    }
  },

  // Конфигурация для Vue.js
  // Распространяем recommended правила Vue
  ...vuePlugin.configs['flat/recommended'],

  // Дополнительные настройки для Vue файлов
  {
    // Применяется только к Vue файлам
    files: ['**/*.vue'],

    languageOptions: {
      // Парсер для Vue файлов
      parser: vueParser,

      parserOptions: {
        // Используем TypeScript парсер внутри Vue файлов
        parser: tsParser,
        ecmaVersion: 'latest',
        sourceType: 'module',

        // Включаем JSX фичи (для Vue 3 с JSX)
        ecmaFeatures: {
          jsx: true
        }
      },

      // Глобальные переменные для Composition API
      globals: {
        // Компиляционные макросы Vue 3
        defineProps: 'readonly', // readonly - только чтение
        defineEmits: 'readonly', // writable - можно изменять
        defineExpose: 'readonly',
        withDefaults: 'readonly',
        // Браузерные таймеры
        setTimeout: 'readonly',
        clearTimeout: 'readonly',
        setInterval: 'readonly',
        clearInterval: 'readonly'
      }
    },

    plugins: {
      // Плагин Vue
      vue: vuePlugin,
      // Плагин TypeScript (нужен для TS правил в Vue SFC)
      '@typescript-eslint': ts
    },

    rules: {
      // ========== ПРАВИЛА VUE ==========
      // Отключаем базовое правило в пользу TS-версии
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': 'warn',

      // Требовать ключ для v-for (рекомендуется для производительности)
      // Варианты: 'error' / 'warn' / 'off'
      'vue/require-v-for-key': 'warn',

      // Запрещать v-if и v-for на одном элементе
      'vue/no-use-v-if-with-v-for': 'warn',

      // Предупреждение об использовании v-html (XSS риск)
      'vue/no-v-html': 'off',

      // Требовать указание типов для props
      'vue/require-prop-types': 'warn',

      // Требовать значения по умолчанию для props
      'vue/require-default-prop': 'warn',

      // Контент внутри html тегов на новой строке
      // Выключено, чтобы не конфликтовать с Prettier
      'vue/singleline-html-element-content-newline': 'off',

      // Кавычки в HTML атрибутах
      // Варианты: ['error', 'double'] / ['error', 'single']
      'vue/html-quotes': ['error', 'double', { avoidEscape: true }],

      // Стиль именования пользовательских событий
      // Варианты: ['warn', 'camelCase'] / ['warn', 'kebab-case']
      'vue/custom-event-name-casing': ['warn', 'camelCase'],

      // Именование компонентов (разрешаем однословные имена)
      // Варианты: 'error' / 'warn' / 'off' / ['warn', { ignores: [...] }]
      'vue/multi-word-component-names': [
        'off',
        {
          ignores: ['Index', 'Default', 'App', 'Error', 'Loading']
        }
      ],

      // Порядок блоков в SFC (Single File Component)
      // Варианты: ['warn', { order: ['template', 'script', 'style'] }]
      'vue/block-order': [
        'warn',
        {
          order: ['template', 'script', 'style']
        }
      ],

      // Порядок атрибутов в Vue компонентах
      // Группы: DEFINITION, LIST_RENDERING, CONDITIONALS, RENDER_MODIFIERS, GLOBAL,
      //         UNIQUE, SLOT, TWO_WAY_BINDING, OTHER_DIRECTIVES, ATTR_DYNAMIC,
      //         ATTR_STATIC, ATTR_SHORTHAND_BOOL, EVENTS, CONTENT
      'vue/attributes-order': [
        'warn',
        {
          order: [
            'DEFINITION', // v-is
            'LIST_RENDERING', // v-for
            'CONDITIONALS', // v-if, v-else-if, v-else, v-show, v-cloak
            'RENDER_MODIFIERS', // v-once, v-pre
            'GLOBAL', // id
            ['UNIQUE', 'SLOT'], // ref, key, slot, v-slot
            'TWO_WAY_BINDING', // v-model
            'OTHER_DIRECTIVES', // v-custom-directive
            'ATTR_DYNAMIC', // :prop, v-bind:prop
            'ATTR_STATIC', // обычные атрибуты (class, style, data-*)
            'ATTR_SHORTHAND_BOOL', // булевые атрибуты (disabled, required)
            'EVENTS', // @event, v-on:event
            'CONTENT' // v-html, v-text
          ],
          // Сортировать внутри групп по алфавиту
          // Варианты: true / false
          alphabetical: true
        }
      ],

      // Максимальное количество атрибутов в строке
      // Варианты: число / { singleline: { max: N }, multiline: { max: N } }
      'vue/max-attributes-per-line': [
        'error',
        {
          singleline: { max: 1 }, // в однострочном режиме: 1 атрибут
          multiline: { max: 1 } // в многострочном режиме: 1 атрибут на строку
        }
      ],

      // Отступы в HTML/Vue template
      // Варианты: 2 / 4 / 'tab'
      'vue/html-indent': [
        'error',
        2,
        {
          attribute: 1, // отступ для атрибутов
          baseIndent: 1, // базовый отступ
          closeBracket: 0, // отступ для закрывающей скобки
          alignAttributesVertically: true, // выравнивать атрибуты вертикально
          ignores: []
        }
      ]
    }
  }
]

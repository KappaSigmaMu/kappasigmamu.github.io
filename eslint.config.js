const { defineConfig } = require('eslint/config')
const importX = require('eslint-plugin-import-x')
const react = require('eslint-plugin-react')
const reactHooks = require('eslint-plugin-react-hooks')
const globals = require('globals')
const tseslint = require('typescript-eslint')

module.exports = defineConfig([
  {
    ignores: ['**/*.d.ts', 'src/canary-component/**', 'src/pages/AnatomyPage/AnatomyScene.js', 'eslint.config.js'],
  },
  {
    files: ['src/**/*.{js,mjs,jsx,ts,tsx}'],
    extends: [
      tseslint.configs.recommended,
      importX.flatConfigs.typescript,
      react.configs.flat.recommended,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: 'module',
      parserOptions: {
        project: './tsconfig.json',
        tsconfigRootDir: __dirname,
      },
      globals: {
        ...globals.jest,
        ...globals.node,
      },
    },
    settings: {
      react: { version: 'detect' },
      'import-x/external-module-folders': ['node_modules', '.papi/descriptors'],
      'import-x/resolver-next': [
        importX.createNodeResolver({
          extensions: ['.ts', '.cts', '.mts', '.tsx', '.js', '.jsx', '.mjs', '.cjs'],
        }),
      ],
    },
    plugins: {
      'react-hooks': reactHooks,
    },
    rules: {
      '@typescript-eslint/consistent-type-imports': ['error', { fixStyle: 'inline-type-imports' }],
      '@typescript-eslint/explicit-function-return-type': 0,
      '@typescript-eslint/explicit-member-accessibility': [
        'warn',
        { overrides: { constructors: 'no-public' } },
      ],
      '@typescript-eslint/explicit-module-boundary-types': 0,
      '@typescript-eslint/member-ordering': 'warn',
      '@typescript-eslint/naming-convention': [
        'warn',
        {
          selector: 'interface',
          format: ['PascalCase'],
        },
      ],
      '@typescript-eslint/no-inferrable-types': 'warn',
      '@typescript-eslint/no-unused-vars': ['warn', {
        argsIgnorePattern: '^_',
        caughtErrorsIgnorePattern: '^_',
        varsIgnorePattern: '^_',
      }],
      '@typescript-eslint/ban-ts-comment': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-non-null-assertion': 'off',
      '@typescript-eslint/no-unused-expressions': 'off',
      'import-x/newline-after-import': ['warn'],
      'import-x/no-default-export': ['warn'],
      'import-x/order': [
        'warn',
        {
          groups: ['external', 'builtin'],
          'newlines-between': 'never',
          alphabetize: {
            order: 'asc',
            caseInsensitive: true,
          },
        },
      ],
      'max-len': ['warn', { code: 120 }],
      'no-duplicate-imports': 'warn',
      'no-import-assign': 'warn',
      'no-multiple-empty-lines': ['warn', { max: 1 }],
      'no-useless-rename': 'warn',
      'object-shorthand': 'warn',
      'react/react-in-jsx-scope': 'off',
      'react-hooks/rules-of-hooks': 'error',
      semi: ['error', 'never'],
    },
  },
  {
    files: ['**/*.tsx'],
    rules: {
      'react/prop-types': 'off',
    },
  },
])

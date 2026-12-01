import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import perfectionist from 'eslint-plugin-perfectionist';
import tseslint from 'typescript-eslint';

export default [
  { ignores: ['dist', 'build', 'node_modules', '*.config.js'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      perfectionist: perfectionist,
    },
    rules: {
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-unused-vars': 'off',
      'no-empty-function': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-unused-vars': 'warn',
      '@typescript-eslint/ban-ts-comment': 'off',

      'no-useless-catch': 'off',
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'off',
      'no-constant-binary-expression': 'off',
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],

      'perfectionist/sort-imports': ['warn', { type: 'line-length', order: 'desc' }],
      'perfectionist/sort-objects': ['warn', { type: 'line-length', order: 'desc' }],
      'perfectionist/sort-named-imports': ['warn', { type: 'line-length', order: 'desc' }],
      'perfectionist/sort-object-types': ['warn', { type: 'line-length', order: 'desc' }],
      'perfectionist/sort-interfaces': ['warn', { type: 'line-length', order: 'desc' }],
      'perfectionist/sort-intersection-types': ['warn', { type: 'line-length', order: 'desc' }],
      'perfectionist/sort-jsx-props': ['warn', { type: 'line-length', order: 'desc' }],
      'perfectionist/sort-array-includes': 'warn',
      'perfectionist/sort-union-types': 'warn',
    },
  },
];

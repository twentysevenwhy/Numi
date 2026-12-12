export default {
  extends: ['stylelint-config-standard-scss'],

  ignoreFiles: ['**/node_modules/**', '**/dist/**', '**/coverage/**', '**/.next/**'],

  rules: {
    'color-function-notation': 'modern',
    'alpha-value-notation': 'number',
    'selector-class-pattern': null,
    'scss/at-mixin-pattern': null,
    'scss/dollar-variable-pattern': null,
  },

  overrides: [
    {
      files: ['**/*.styles.ts', '**/*.styles.tsx'],
      customSyntax: 'postcss-styled-syntax',
    },
  ],
};

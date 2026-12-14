// Code lint for the app and its build scripts. Runs in `npm run check`, so CI blocks a pull
// request that breaks a rule. Formatting is not linted; correctness is:
//
// - typescript-eslint's recommended rules catch unused code, unsafe patterns and mistakes
//   the type checker allows.
// - react-hooks enforces the rules of hooks, the source of the subtlest React bugs.
// - jsx-a11y catches accessibility mistakes in markup (missing alt text, unlabelled
//   controls, invalid ARIA) before axe sees them in a browser.
import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import jsxA11y from 'eslint-plugin-jsx-a11y';

export default tseslint.config(
  { ignores: ['dist', 'dist-ssr', 'node_modules', 'public', 'content/imageSizes.ts', 'content/blog/postIndex.ts'] },
  {
    files: ['**/*.{ts,tsx}'],
    extends: [js.configs.recommended, ...tseslint.configs.recommended, jsxA11y.flatConfigs.recommended],
    plugins: { 'react-hooks': reactHooks },
    languageOptions: { ecmaVersion: 2022, globals: globals.browser },
    rules: {
      ...reactHooks.configs.recommended.rules,
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      // A scrollable region must be focusable to be scrolled from the keyboard.
      'jsx-a11y/no-noninteractive-tabindex': ['error', { roles: ['tabpanel', 'region'] }],
    },
  },
  {
    files: ['scripts/**/*.{js,mjs}', '*.config.{js,ts}'],
    extends: [js.configs.recommended],
    languageOptions: { ecmaVersion: 2022, sourceType: 'module', globals: globals.node },
  },
);

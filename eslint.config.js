// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*'],
  },
  {
    // React Three Fiber uses custom JSX props (position, args, attach, etc.)
    // that react/no-unknown-property incorrectly flags.
    rules: {
      'react/no-unknown-property': 'off',
    },
  },
]);

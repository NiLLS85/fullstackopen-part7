import globals from 'globals'
import js from '@eslint/js'
import prettier from 'eslint-config-prettier'

// El formato lo decide Prettier; ESLint se queda con las reglas de calidad.
export default [
  js.configs.recommended,
  {
    files: ['**/*.js'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: { ...globals.node },
      ecmaVersion: 'latest',
    },
    rules: {
      eqeqeq: 'error',
      'no-console': 'off',
      'no-unused-vars': ['error', { args: 'none' }],
    },
  },
  {
    ignores: ['dist/**'],
  },
  prettier,
]

import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactHooks from 'eslint-plugin-react-hooks';
import boundaries from 'eslint-plugin-boundaries';
import prettier from 'eslint-config-prettier';

const LAYERS = ['app', 'pages', 'widgets', 'features', 'entities', 'shared'];

const policies = LAYERS.map((layer, index) => ({
  from: { element: { type: layer } },
  allow: {
    to: {
      element: {
        types: layer === 'shared' ? ['shared'] : LAYERS.slice(index + 1),
      },
    },
  },
}));

export default tseslint.config(
  { ignores: ['dist', 'node_modules'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    plugins: {
      'react-hooks': reactHooks,
      boundaries,
    },
    settings: {
      'import/resolver': {
        typescript: { project: ['./tsconfig.app.json'] },
      },
      'boundaries/elements': LAYERS.map((layer) => ({
        type: layer,
        pattern: layer === 'app' ? 'src/app' : `src/${layer}/*`,
      })),
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          policies,
        },
      ],
    },
  },
  prettier
);

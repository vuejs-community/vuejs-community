import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@brishstack/compiler',
  description: 'Compiles JSX to direct DOM code for @brishstack/web: build plugins and a command-line tool.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'brishstack',
    'jsx',
    'compiler',
    'vite-plugin',
    'esbuild-plugin',
    'rollup-plugin',
  ],
  links: {
    github: 'https://github.com/BrishStack/js',
    npm: 'https://www.npmjs.com/package/@brishstack/compiler',
    website: 'https://github.com/BrishStack/js/tree/main/packages/compiler#readme',
  },
  source: {
    github: 'BrishStack/js',
    npm: '@brishstack/compiler',
  },
})

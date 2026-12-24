import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@justive/patty-unplugin',
  description: 'Compile ts-pattern match() into plain branching code at build time (Vite, Rollup, Rolldown, esbuild, webpack, Rspack)',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'ts-pattern',
    'pattern-matching',
    'compiler',
    'unplugin',
    'vite-plugin',
    'rollup-plugin',
    'esbuild-plugin',
    'webpack-plugin',
    'rspack-plugin',
  ],
  links: {
    github: 'https://github.com/JUSTIVE/patty',
    npm: 'https://www.npmjs.com/package/@justive/patty-unplugin',
    website: 'https://github.com/JUSTIVE/patty#readme',
  },
  source: {
    github: 'JUSTIVE/patty',
    npm: '@justive/patty-unplugin',
  },
})

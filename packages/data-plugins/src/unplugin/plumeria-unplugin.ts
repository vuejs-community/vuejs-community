import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@plumeria/unplugin',
  description: 'Universal Plumeria plugin for various build tools',
  icon: 'icon:dark-unplugin',
  category: 'plugin',
  types: [
    'unplugin',
  ],
  tags: [
    'plumeria',
    'css',
    'unplugin',
    'vite',
    'webpack',
    'rsbuild',
    'rspack',
    'esbuild',
    'farm',
    'rollup',
    'rolldown',
    'bun',
  ],
  links: {
    github: 'https://github.com/zss-labs/plumeria',
    npm: 'https://www.npmjs.com/package/@plumeria/unplugin',
    website: 'https://plumeria.dev',
  },
  source: {
    github: 'zss-labs/plumeria',
    npm: '@plumeria/unplugin',
  },
  stats: {
    stars: 23,
    downloads: {
      monthly: 9499,
      weekly: 1483,
    },
  },
})

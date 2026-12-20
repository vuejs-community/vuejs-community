import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-module-list',
  description: '🧶 Vite plugin that generates imports for a folder\'s modules.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'module',
    'generator',
    'import',
  ],
  links: {
    github: 'https://github.com/nevoland/vite-plugin-module-list',
    npm: 'https://www.npmjs.com/package/vite-plugin-module-list',
    website: 'https://github.com/nevoland/vite-plugin-module-list#readme',
  },
  source: {
    github: 'nevoland/vite-plugin-module-list',
    npm: 'vite-plugin-module-list',
  },
  stats: {
    stars: 3,
    downloads: {
      monthly: 443,
      weekly: 48,
    },
  },
})

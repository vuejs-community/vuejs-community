import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@jay-framework/vite-plugin',
  description: 'The plugin transform `.jay-html` files and jay component files as part of a vite build.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'jay',
    'secure',
    'vite-plugin',
    'jay-stack',
  ],
  links: {
    github: 'https://github.com/jay-framework/jay',
    npm: 'https://www.npmjs.com/package/@jay-framework/vite-plugin',
    website: 'https://jay-framework.dev',
  },
  source: {
    github: 'jay-framework/jay',
    npm: '@jay-framework/vite-plugin',
  },
  stats: {
    stars: 0,
    downloads: {
      monthly: 1290,
      weekly: 52,
    },
  },
})

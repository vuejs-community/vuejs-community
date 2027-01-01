import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@marko/vite',
  description: 'A Marko plugin for Vite',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'loader',
    'marko',
    'plugin',
    'transform',
    'vite',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/marko-js/vite',
    npm: 'https://www.npmjs.com/package/@marko/vite',
    website: 'https://github.com/marko-js/vite',
  },
  source: {
    github: 'marko-js/vite',
    npm: '@marko/vite',
  },
})

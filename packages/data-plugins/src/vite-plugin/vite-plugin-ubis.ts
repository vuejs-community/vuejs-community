import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-ubis',
  description: 'Compiles the recipes of Ubis, .ubis.css files, in Vite\'s dev server and builds',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'css',
    'compiler',
    'variants',
    'design-system',
  ],
  links: {
    github: 'https://github.com/hexplus/ubis',
    npm: 'https://www.npmjs.com/package/vite-plugin-ubis',
    website: 'https://github.com/hexplus/ubis#readme',
  },
  source: {
    github: 'hexplus/ubis',
    npm: 'vite-plugin-ubis',
  },
})

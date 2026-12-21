import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@colvia/vite-plugin',
  description: 'Vite plugin for Colvia whole-program TSX compilation and HMR',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'colvia',
    'vite',
    'vite-plugin',
    'tsx',
    'hmr',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/@colvia/vite-plugin',
  },
  source: {
    npm: '@colvia/vite-plugin',
  },
})

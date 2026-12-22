import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@smartfront/vite',
  description: 'Vite plugin that turns @operation comments into typed Smartfront operation metadata at build time.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'smartfront',
    'vite',
    'vite-plugin',
    'typescript',
    'jsdoc',
    'react',
    'vue',
  ],
  links: {
    github: 'https://github.com/Vinicius-C/smartfront',
    npm: 'https://www.npmjs.com/package/@smartfront/vite',
    website: 'https://github.com/Vinicius-C/smartfront#readme',
  },
  source: {
    github: 'Vinicius-C/smartfront',
    npm: '@smartfront/vite',
  },
})

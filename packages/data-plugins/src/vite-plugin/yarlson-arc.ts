import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@yarlson/arc',
  description: 'React 19 client runtime and Vite plugin for github.com/yarlson/arc',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'arc',
    'golang',
    'react',
    'vite',
    'vite-plugin',
    'fullstack',
  ],
  links: {
    github: 'https://github.com/yarlson/arc',
    npm: 'https://www.npmjs.com/package/@yarlson/arc',
    website: 'https://yarlson.github.io/arc/',
  },
  source: {
    github: 'yarlson/arc',
    npm: '@yarlson/arc',
  },
})

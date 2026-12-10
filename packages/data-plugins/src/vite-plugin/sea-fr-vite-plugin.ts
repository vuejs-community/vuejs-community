import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@sea-fr/vite-plugin',
  description: 'Official Vite plugin for compiling Sea .sea Single File Components with virtual CSS modules and HMR.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'sea',
    'vite',
    'vite-plugin',
    'sfc',
    'hmr',
  ],
  links: {
    github: 'https://github.com/sea-fr/sea',
    npm: 'https://www.npmjs.com/package/@sea-fr/vite-plugin',
    website: 'https://github.com/sea-fr/sea/tree/main/packages/vite-plugin#readme',
  },
  source: {
    github: 'sea-fr/sea',
    npm: '@sea-fr/vite-plugin',
  },
})

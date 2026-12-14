import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@iconcat/vite',
  description: 'Vite adapter for Iconcat catalog CSS.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'iconcat',
    'icons',
    'vite',
    'vite-plugin',
    'css',
  ],
  links: {
    github: 'https://github.com/yunsii/iconcat',
    npm: 'https://www.npmjs.com/package/@iconcat/vite',
    website: 'https://iconcat.vercel.app',
  },
  source: {
    github: 'yunsii/iconcat',
    npm: '@iconcat/vite',
  },
})

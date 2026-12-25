import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@gcss/vite',
  description: 'Independent Vite 6 plugin for direct .gcss imports using the native dotgcss compiler binary.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'dotgcss',
    'gcss',
    'vite',
    'vite-plugin',
    'css',
    'stylesheet',
  ],
  links: {
    github: 'https://github.com/sorabhorg/dotgcss',
    npm: 'https://www.npmjs.com/package/@gcss/vite',
    website: 'https://github.com/sorabhorg/dotgcss#readme',
  },
  source: {
    github: 'sorabhorg/dotgcss',
    npm: '@gcss/vite',
  },
})

import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@ruleo/vite-config',
  description: 'Vite 和 Vitest 的约定，做成一个插件，只补你没写的选项',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'vitest',
    'vue',
    'react',
  ],
  links: {
    github: 'https://github.com/yue1123/ruleo',
    npm: 'https://www.npmjs.com/package/@ruleo/vite-config',
    website: 'https://github.com/yue1123/ruleo#readme',
  },
  source: {
    github: 'yue1123/ruleo',
    npm: '@ruleo/vite-config',
  },
})

import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@exeque/lumberjack-vite',
  description: 'Upload a Vite build\'s source maps to Lumberjack',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'lumberjack',
    'sourcemaps',
    'error-tracking',
  ],
  links: {
    github: 'https://github.com/ExeQue/vite-lumberjack',
    npm: 'https://www.npmjs.com/package/@exeque/lumberjack-vite',
    website: 'https://github.com/ExeQue/vite-lumberjack',
  },
  source: {
    github: 'ExeQue/vite-lumberjack',
    npm: '@exeque/lumberjack-vite',
  },
})

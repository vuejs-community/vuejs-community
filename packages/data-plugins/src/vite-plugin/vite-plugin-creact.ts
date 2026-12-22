import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-creact',
  description: 'Vite plugin that compiles a React app and its CSS into a single JS bundle plus JSON style tables for the creact runtime.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'react',
    'css',
    'creact',
    'quickjs',
    'game-ui',
  ],
  links: {
    github: 'https://github.com/getcreact/creact',
    npm: 'https://www.npmjs.com/package/vite-plugin-creact',
    website: 'https://getcreact.com',
  },
  source: {
    github: 'getcreact/creact',
    npm: 'vite-plugin-creact',
  },
})

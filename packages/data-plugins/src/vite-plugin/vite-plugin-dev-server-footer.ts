import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-dev-server-footer',
  description: 'Nuxt-style pinned terminal footer for Vite dev and preview servers: local URL, basic info and HMR status.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'dev-server',
    'preview-server',
    'terminal',
    'footer',
    'status-bar',
    'hmr',
    'hot-reload',
    'nuxt-style',
  ],
  links: {
    github: 'https://github.com/171h/vite-plugin-dev-server-footer',
    npm: 'https://www.npmjs.com/package/vite-plugin-dev-server-footer',
    website: 'https://github.com/171h/vite-plugin-dev-server-footer#readme',
  },
  source: {
    github: '171h/vite-plugin-dev-server-footer',
    npm: 'vite-plugin-dev-server-footer',
  },
})

import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@oxreact/vite-plugin',
  description: 'Vite dev-server plugin and live-reload launcher for Oxreact.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'react',
    'hmr',
    'desktop',
    'oxreact',
  ],
  links: {
    github: 'https://github.com/project-oxreact/oxreact',
    npm: 'https://www.npmjs.com/package/@oxreact/vite-plugin',
    website: 'https://github.com/project-oxreact/oxreact#readme',
  },
  source: {
    github: 'project-oxreact/oxreact',
    npm: '@oxreact/vite-plugin',
  },
})

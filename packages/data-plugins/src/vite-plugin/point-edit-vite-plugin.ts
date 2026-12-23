import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@point-edit/vite-plugin',
  description: 'Vite plugin that tags JSX elements with their source location for the Point-and-Edit overlay',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'point-edit',
    'vite-plugin',
    'vite',
    'react',
    'dev-tools',
    'inspector',
    'mcp',
  ],
  links: {
    github: 'https://github.com/surendra1151/point-edit',
    npm: 'https://www.npmjs.com/package/@point-edit/vite-plugin',
    website: 'https://github.com/surendra1151/point-edit/tree/main/packages/vite-plugin#readme',
  },
  source: {
    github: 'surendra1151/point-edit',
    npm: '@point-edit/vite-plugin',
  },
})

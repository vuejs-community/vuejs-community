import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@graftweb/vite-plugin',
  description: 'Vite plugin for Graft apps: graft.json, a simulated host in development, a .graft after build',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'graft',
    'vite',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/webpodjs/graft',
    npm: 'https://www.npmjs.com/package/@graftweb/vite-plugin',
    website: 'https://github.com/webpodjs/graft/tree/main/packages/vite-plugin#readme',
  },
  source: {
    github: 'webpodjs/graft',
    npm: '@graftweb/vite-plugin',
  },
})

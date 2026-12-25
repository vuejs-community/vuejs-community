import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@graftweb/vite-plugin',
  description: 'Vite plugin for Graft: graft.json, a simulated host and a .graft for apps; a local runtime origin for hosts',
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
    github: 'https://github.com/graftweb/graft',
    npm: 'https://www.npmjs.com/package/@graftweb/vite-plugin',
    website: 'https://github.com/graftweb/graft/tree/main/packages/vite-plugin#readme',
  },
  source: {
    github: 'graftweb/graft',
    npm: '@graftweb/vite-plugin',
  },
})

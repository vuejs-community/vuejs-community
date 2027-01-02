import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@fongflow/vite-plugin-app',
  description: 'Vite plugin for FongFlow apps: checks fongflow.app.json, makes the bundle\'s paths relative, puts the manifest in the bundle and keeps HMR working inside FongFlow\'s iframe.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'fongflow',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/fozg/fongflow',
    npm: 'https://www.npmjs.com/package/@fongflow/vite-plugin-app',
    website: 'https://fongflow.com/developers',
  },
  source: {
    github: 'fozg/fongflow',
    npm: '@fongflow/vite-plugin-app',
  },
})

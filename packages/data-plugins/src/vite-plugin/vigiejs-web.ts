import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@vigiejs/web',
  description: 'What people see of a web app, in Vigie, with one line in vite.config: page views and vitals, errors in your own files, calls joined to the trace of the server, and the steps of a server render.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'nuxt',
    'tanstack-start',
    'solidstart',
    'vue',
    'react',
    'web-vitals',
    'source-maps',
    'observability',
    'vigie',
  ],
  links: {
    github: 'https://github.com/ChronicStone/vigie',
    npm: 'https://www.npmjs.com/package/@vigiejs/web',
    website: 'https://vigie.chronicstone.dev/docs/install/frontend',
  },
  source: {
    github: 'ChronicStone/vigie',
    npm: '@vigiejs/web',
  },
})

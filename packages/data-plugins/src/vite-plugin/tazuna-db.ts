import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@tazuna/db',
  description: 'Record which rows your app inserts, updates and deletes — with read-only database access. Part of tazuna (formerly ashiato).',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'tazuna',
    'database',
    'diff',
    'testing',
    'sql-server',
    'oracle',
    'postgres',
    'mysql',
    'sqlite',
    'playwright',
    'vite-plugin',
    'webview2',
  ],
  links: {
    github: 'https://github.com/ishibashi0112/ashiato',
    npm: 'https://www.npmjs.com/package/@tazuna/db',
    website: 'https://github.com/ishibashi0112/ashiato#readme',
  },
  source: {
    github: 'ishibashi0112/ashiato',
    npm: '@tazuna/db',
  },
})

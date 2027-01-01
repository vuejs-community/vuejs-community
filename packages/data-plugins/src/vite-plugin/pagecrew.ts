import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'pagecrew',
  description: 'See your coding agents as live cursors on your localhost.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'react',
    'claude-code',
    'ai-agents',
    'coding-agents',
    'developer-tools',
  ],
  links: {
    github: 'https://github.com/MikelCruz/pagecrew',
    npm: 'https://www.npmjs.com/package/pagecrew',
    website: 'https://github.com/MikelCruz/pagecrew#readme',
  },
  source: {
    github: 'MikelCruz/pagecrew',
    npm: 'pagecrew',
  },
})

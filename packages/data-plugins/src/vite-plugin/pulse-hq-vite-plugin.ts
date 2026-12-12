import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@pulse-hq/vite-plugin',
  description: 'Uploads your build\'s source maps to Pulse, so browser errors show your original code.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'source-maps',
    'sourcemaps',
    'observability',
    'pulse',
  ],
  links: {
    github: 'https://github.com/Pantheon-Labs-Inc/Pulse',
    npm: 'https://www.npmjs.com/package/@pulse-hq/vite-plugin',
    website: 'https://pulsehq.dev',
  },
  source: {
    github: 'Pantheon-Labs-Inc/Pulse',
    npm: '@pulse-hq/vite-plugin',
  },
})

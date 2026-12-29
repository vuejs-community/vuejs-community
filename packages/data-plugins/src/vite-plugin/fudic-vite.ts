import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@fudic/vite',
  description: 'Vite plugin for fudic — compiles .fud, filesystem routing, incremental SSG.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'fudic',
    'fudie',
    'declarative-shadow-dom',
    'vite-plugin',
    'ssg',
    'bff',
    'backend-for-frontend',
  ],
  links: {
    github: 'https://github.com/fudiePlatform/fudic',
    npm: 'https://www.npmjs.com/package/@fudic/vite',
    website: 'https://fudic.dev',
  },
  source: {
    github: 'fudiePlatform/fudic',
    npm: '@fudic/vite',
  },
})

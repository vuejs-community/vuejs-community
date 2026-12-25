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
  ],
  links: {
    github: 'https://github.com/fudiePlatform/fudic',
    npm: 'https://www.npmjs.com/package/@fudic/vite',
    website: 'https://github.com/fudiePlatform/fudic/tree/main/packages/vite#readme',
  },
  source: {
    github: 'fudiePlatform/fudic',
    npm: '@fudic/vite',
  },
})

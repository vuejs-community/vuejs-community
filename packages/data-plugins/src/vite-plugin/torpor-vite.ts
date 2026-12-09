import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@torpor/vite',
  description: 'Vite plugin to compile Torpor components',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'torpor',
    'vite',
    'vite-plugin',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/@torpor/vite',
  },
  source: {
    npm: '@torpor/vite',
  },
})

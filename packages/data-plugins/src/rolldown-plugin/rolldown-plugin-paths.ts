import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'rolldown-plugin-paths',
  description: 'Rolldown plugin that rewrites module IDs in the bundle output',
  icon: 'logos:rolldown-icon',
  category: 'plugin',
  types: [
    'rolldown-plugin',
  ],
  tags: [
    'rolldown',
    'rolldown-plugin',
    'plugin',
  ],
  links: {
    github: 'https://github.com/alexeyandkartashov/ucode.ts',
    npm: 'https://www.npmjs.com/package/rolldown-plugin-paths',
  },
  source: {
    github: 'alexeyandkartashov/ucode.ts',
    npm: 'rolldown-plugin-paths',
  },
})

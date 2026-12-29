import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@r_masseater/content-modules',
  description: 'Imports files of your own text format from TypeScript with exact types: one definition loads them in Vite and Node.js, writes their declarations and shows their errors in the editor and tsc through a TypeScript 7 content mapper.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'content-mapper',
    'dsl',
    'effect',
    'module-hooks',
    'tanstack-intent',
    'typescript',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/masseater/ecosystems',
    npm: 'https://www.npmjs.com/package/@r_masseater/content-modules',
    website: 'https://github.com/masseater/ecosystems/tree/main/libs/content-modules#readme',
  },
  source: {
    github: 'masseater/ecosystems',
    npm: '@r_masseater/content-modules',
  },
})

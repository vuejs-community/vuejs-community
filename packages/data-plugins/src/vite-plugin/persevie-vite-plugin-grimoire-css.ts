import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@persevie/vite-plugin-grimoire-css',
  description: 'Vite plugin that runs the Grimoire CSS command line tool: CSS before the build and after each change in the dev server.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'css',
    'grimoire-css',
  ],
  links: {
    github: 'https://github.com/persevie/grimoire-css',
    npm: 'https://www.npmjs.com/package/@persevie/vite-plugin-grimoire-css',
    website: 'https://github.com/persevie/grimoire-css',
  },
  source: {
    github: 'persevie/grimoire-css',
    npm: '@persevie/vite-plugin-grimoire-css',
  },
})

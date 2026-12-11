import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@jig-ts/vite',
  description: 'The Vite plugin for Jig: the stories page on the dev server, the static build, and story sources.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'ember',
    'storybook',
    'stories',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/joegaudet/jig',
    npm: 'https://www.npmjs.com/package/@jig-ts/vite',
    website: 'https://ember-workbench.dev/jig/',
  },
  source: {
    github: 'joegaudet/jig',
    npm: '@jig-ts/vite',
  },
})

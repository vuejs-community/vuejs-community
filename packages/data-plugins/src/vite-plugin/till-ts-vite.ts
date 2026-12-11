import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@till-ts/vite',
  description: 'Till for Vite: the virtual module virtual:till/public with the public keys only, bake and inject modes, and two guards that fail the build when a secret gets into browser code.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'till',
    'vite',
    'vite-plugin',
    'ember',
    'secrets',
    'env',
  ],
  links: {
    github: 'https://github.com/joegaudet/till',
    npm: 'https://www.npmjs.com/package/@till-ts/vite',
    website: 'https://ember-workbench.dev/till/',
  },
  source: {
    github: 'joegaudet/till',
    npm: '@till-ts/vite',
  },
})

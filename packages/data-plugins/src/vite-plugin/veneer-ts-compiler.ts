import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@veneer-ts/compiler',
  description: 'Array literals, object literals and template strings in Ember templates: a Vite plugin and a rollback codemod.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'ember',
    'glimmer',
    'templates',
    'vite-plugin',
    'codemod',
  ],
  links: {
    github: 'https://github.com/ember-workbench/veneer',
    npm: 'https://www.npmjs.com/package/@veneer-ts/compiler',
    website: 'https://ember-workbench.dev/veneer/',
  },
  source: {
    github: 'ember-workbench/veneer',
    npm: '@veneer-ts/compiler',
  },
})

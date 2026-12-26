import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@switchyard-ts/cli',
  description: 'The switchyard command: diagrams, xstate/SCXML export and import, and add, which copies the source of the Ember parts into your app; plus a Vite plugin.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'statechart',
    'cli',
    'vite-plugin',
    'diagram',
  ],
  links: {
    github: 'https://github.com/ember-workbench/switchyard',
    npm: 'https://www.npmjs.com/package/@switchyard-ts/cli',
    website: 'https://ember-workbench.dev/switchyard/',
  },
  source: {
    github: 'ember-workbench/switchyard',
    npm: '@switchyard-ts/cli',
  },
})

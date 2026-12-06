import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-ember-gts',
  description: 'Vite plugin for Ember 7 without ember-cli: compiles .gjs/.gts and decorators and resolves @ember/* from ember-source, for the browser, server renders and Vitest.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'ember',
    'glimmer',
    'gts',
    'gjs',
    'template-tag',
  ],
  links: {
    github: 'https://github.com/betocantu93/inertia-ember',
    npm: 'https://www.npmjs.com/package/vite-plugin-ember-gts',
    website: 'https://github.com/betocantu93/inertia-ember/tree/main/packages/vite-plugin-ember-gts#readme',
  },
  source: {
    github: 'betocantu93/inertia-ember',
    npm: 'vite-plugin-ember-gts',
  },
})

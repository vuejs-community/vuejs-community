import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@localess/vue',
  description: 'Vue 3 integration for the Localess headless CMS: components, composables, Vite plugin, rich text, and Visual Editor sync.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'localess',
    'cms',
    'headless-cms',
    'vue',
    'vite-plugin',
    'visual-editor',
    'typescript',
  ],
  links: {
    github: 'https://github.com/localess/localess-js',
    npm: 'https://www.npmjs.com/package/@localess/vue',
    website: 'https://github.com/localess/localess-js/tree/main/packages/vue#readme',
  },
  source: {
    github: 'localess/localess-js',
    npm: '@localess/vue',
  },
})

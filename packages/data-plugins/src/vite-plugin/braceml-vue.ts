import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@braceml/vue',
  description: 'BraceML for Vue 3: compiler and Vite plugin',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'braceml',
    'template',
    'html',
    'template-language',
    'vue',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/pavlovt/braceml',
    npm: 'https://www.npmjs.com/package/@braceml/vue',
    website: 'https://github.com/pavlovt/braceml#readme',
  },
  source: {
    github: 'pavlovt/braceml',
    npm: '@braceml/vue',
  },
})

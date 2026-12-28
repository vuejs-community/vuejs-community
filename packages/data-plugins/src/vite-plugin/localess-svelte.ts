import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@localess/svelte',
  description: 'Svelte 5 and SvelteKit integration for the Localess headless CMS: components, stores, Vite plugin, rich text, and Visual Editor sync.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'localess',
    'cms',
    'headless-cms',
    'svelte',
    'sveltekit',
    'vite-plugin',
    'visual-editor',
    'typescript',
  ],
  links: {
    github: 'https://github.com/localess/localess-js',
    npm: 'https://www.npmjs.com/package/@localess/svelte',
    website: 'https://github.com/localess/localess-js/tree/main/packages/svelte#readme',
  },
  source: {
    github: 'localess/localess-js',
    npm: '@localess/svelte',
  },
})

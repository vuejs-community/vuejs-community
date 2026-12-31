import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@refractkit/vite',
  description: 'The Refract plugin for Vite: builds the theme when the dev server or `vite build` starts, rebuilds on save, shows an invalid theme in Vite\'s error overlay, and dedupes the packages the theme\'s output imports.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'refract',
    'vite',
    'vite-plugin',
    'design-tokens',
    'theme',
  ],
  links: {
    github: 'https://github.com/refractkit/refract',
    npm: 'https://www.npmjs.com/package/@refractkit/vite',
    website: 'https://refractkit.com',
  },
  source: {
    github: 'refractkit/refract',
    npm: '@refractkit/vite',
  },
})

import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@laravel-i18n/vite',
  description: 'Vite plugin for laravel-i18n: language chunks from lang/, tree-shaken to the keys your pages use.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'i18n',
    'laravel',
    'laravel-rust',
    'localization',
    'translation',
    'vite',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/Majkie/laravel-i18n-rust',
    npm: 'https://www.npmjs.com/package/@laravel-i18n/vite',
    website: 'https://github.com/Majkie/laravel-i18n-rust#readme',
  },
  source: {
    github: 'Majkie/laravel-i18n-rust',
    npm: '@laravel-i18n/vite',
  },
})

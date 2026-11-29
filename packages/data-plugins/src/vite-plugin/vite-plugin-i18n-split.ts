import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-i18n-split',
  description: 'Split i18n dictionaries into per-page bundles traced from your code, so a browser downloads only the strings of the pages it opens.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'i18n',
    'i18next',
    'code-splitting',
    'translations',
  ],
  links: {
    github: 'https://github.com/artygrand/vite-plugin-i18n-split',
    npm: 'https://www.npmjs.com/package/vite-plugin-i18n-split',
    website: 'https://github.com/artygrand/vite-plugin-i18n-split#readme',
  },
  source: {
    github: 'artygrand/vite-plugin-i18n-split',
    npm: 'vite-plugin-i18n-split',
  },
})

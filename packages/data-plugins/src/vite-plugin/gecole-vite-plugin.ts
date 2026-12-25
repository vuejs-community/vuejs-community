import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@gecole/vite-plugin',
  description: 'Vite 8 plugin for Gecole: Quasar compatibility aliases, component auto-import and UnoCSS theming',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'gecole',
    'quasar',
    'vite',
    'vite-plugin',
    'unocss',
    'vue',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/@gecole/vite-plugin',
    website: 'https://gitlab.com/gecole/quasar#readme',
  },
  source: {
    npm: '@gecole/vite-plugin',
  },
})

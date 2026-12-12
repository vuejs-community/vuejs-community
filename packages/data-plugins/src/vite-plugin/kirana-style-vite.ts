import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@kirana-style/vite',
  description: 'Kirana for Vite: the Rolldown adapter plus the dev server, with the live stylesheet and CSS hot updates.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'kirana',
    'css',
    'css-in-js',
    'vite',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/kirana-style/kirana',
    npm: 'https://www.npmjs.com/package/@kirana-style/vite',
    website: 'https://kirana.style',
  },
  source: {
    github: 'kirana-style/kirana',
    npm: '@kirana-style/vite',
  },
})

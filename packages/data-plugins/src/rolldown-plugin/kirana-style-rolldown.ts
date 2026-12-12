import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@kirana-style/rolldown',
  description: 'Kirana for Rolldown: compiles modules and emits the stylesheet.',
  icon: 'logos:rolldown-icon',
  category: 'plugin',
  types: [
    'rolldown-plugin',
  ],
  tags: [
    'kirana',
    'css',
    'css-in-js',
    'rolldown',
    'rolldown-plugin',
  ],
  links: {
    github: 'https://github.com/kirana-style/kirana',
    npm: 'https://www.npmjs.com/package/@kirana-style/rolldown',
    website: 'https://kirana.style',
  },
  source: {
    github: 'kirana-style/kirana',
    npm: '@kirana-style/rolldown',
  },
})

import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'glosslint',
  description: 'Lint product terms in Vue, TypeScript and @nuxtjs/i18n locale files against a glossary, through @nuxt/eslint.',
  icon: 'icon:glosslint',
  category: 'nuxt',
  types: [
    'Devtools',
  ],
  filter: [
    '3rd-party',
  ],
  links: {
    github: 'https://github.com/words-with-agents/glosslint',
    npm: 'https://npmjs.com/package/glosslint',
    website: 'https://glosslint.loadsheet.dev',
  },
  source: {
    github: 'words-with-agents/glosslint',
    npm: 'glosslint',
  },
})

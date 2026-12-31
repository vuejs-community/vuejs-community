import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@elunir/autolingua',
  description: 'Extract and translate React UI text at build time with Vite. Serve local dictionaries without runtime AI requests.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'react',
    'i18n',
    'localization',
    'translation',
    'typescript',
  ],
  links: {
    github: 'https://github.com/Elunir/autolingua',
    npm: 'https://www.npmjs.com/package/@elunir/autolingua',
    website: 'https://github.com/Elunir/autolingua#readme',
  },
  source: {
    github: 'Elunir/autolingua',
    npm: '@elunir/autolingua',
  },
})

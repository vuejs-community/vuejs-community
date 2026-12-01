import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@elmeragroup/intl',
  description: 'Source-keyed i18n for React: <T>, useT, msg() and the parser-free runtime that formats compiled catalogs, with the build-time tools: the deny-by-default extractor, the elmera-intl CLI, PO catalogs and their compiler, the Vite and Next build plugins, lint ',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'i18n',
    'intl',
    'react',
    'next',
    'tanstack-start',
    'icu',
    'messageformat',
    'translation',
    'extraction',
    'po',
    'gettext',
    'vite-plugin',
    'oxlint',
  ],
  links: {
    github: 'https://github.com/elmeragroup/intl',
    npm: 'https://www.npmjs.com/package/@elmeragroup/intl',
    website: 'https://github.com/elmeragroup/intl/tree/main/packages/intl#readme',
  },
  source: {
    github: 'elmeragroup/intl',
    npm: '@elmeragroup/intl',
  },
})

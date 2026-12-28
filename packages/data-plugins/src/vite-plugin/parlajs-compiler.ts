import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@parlajs/compiler',
  description: 'Compiles the catalogs of Parla, a type-safe i18n library, into per-locale chunks and typed accessors.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'codegen',
    'compiler',
    'i18n',
    'icu',
    'internationalization',
    'l10n',
    'localization',
    'messageformat',
    'messageformat2',
    'mf2',
    'parla',
    'type-safe',
    'typescript',
    'vite',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/parlajs/parla',
    npm: 'https://www.npmjs.com/package/@parlajs/compiler',
    website: 'https://parlajs.github.io/parla/core/cli/',
  },
  source: {
    github: 'parlajs/parla',
    npm: '@parlajs/compiler',
  },
})

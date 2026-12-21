import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@systemfsoftware/effect-schema-vite',
  description: 'Vite plugin that auto-discovers Effect Schema exports and injects codec law and generation law property tests via @systemfsoftware/effect-schema-law.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'effect',
    'effect-ts',
    'effect-schema',
    'schema',
    'vite',
    'vite-plugin',
    'vitest',
    'plugin',
    'property-testing',
    'property-based-testing',
    'law-testing',
    'codec',
    'typescript',
    'testing',
  ],
  links: {
    github: 'https://github.com/systemfsoftware/effect-schema-law',
    npm: 'https://www.npmjs.com/package/@systemfsoftware/effect-schema-vite',
    website: 'https://github.com/systemfsoftware/effect-schema-law/tree/main/packages/effect-schema-vite#readme',
  },
  source: {
    github: 'systemfsoftware/effect-schema-law',
    npm: '@systemfsoftware/effect-schema-vite',
  },
})

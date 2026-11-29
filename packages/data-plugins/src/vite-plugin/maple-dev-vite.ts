import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@maple-dev/vite',
  description: 'Vite plugin for Maple: gives each built JS file a debug id, keeps source maps out of the deployed output and uploads them, so error stacks in Maple show your original source.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'maple',
    'observability',
    'opentelemetry',
    'source-maps',
    'vite',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/MapleTechLabs/maple',
    npm: 'https://www.npmjs.com/package/@maple-dev/vite',
    website: 'https://maple.dev/docs/errors/source-maps',
  },
  source: {
    github: 'MapleTechLabs/maple',
    npm: '@maple-dev/vite',
  },
})

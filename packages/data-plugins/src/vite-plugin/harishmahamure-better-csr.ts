import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@harishmahamure/better-csr',
  description: 'Vite plugin that starts an approved public request during HTML parsing and lets React or Fetch reuse it.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'react',
    'client-side-rendering',
    'fetch',
    'performance',
    'preload',
  ],
  links: {
    github: 'https://github.com/harishmahamure/better-csr',
    npm: 'https://www.npmjs.com/package/@harishmahamure/better-csr',
    website: 'https://github.com/harishmahamure/better-csr#readme',
  },
  source: {
    github: 'harishmahamure/better-csr',
    npm: '@harishmahamure/better-csr',
  },
})

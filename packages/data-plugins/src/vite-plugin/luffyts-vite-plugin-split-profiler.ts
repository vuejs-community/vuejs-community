import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@luffyts/vite-plugin-split-profiler',
  description: 'Vite plugin for code splitting: finds unused JavaScript in your initial bundle, and lazy chunks that load on every visit, by recording real user sessions.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'code-splitting',
    'bundle-analyzer',
    'bundle-size',
    'unused-code',
    'unused-javascript',
    'code-coverage',
    'lazy-loading',
    'dynamic-import',
    'modulepreload',
    'performance',
    'web-performance',
    'performance-budget',
    'profiler',
    'rolldown',
    'playwright',
  ],
  links: {
    github: 'https://github.com/abdelfatah-ashour/vite-plugin-split-profiler',
    npm: 'https://www.npmjs.com/package/@luffyts/vite-plugin-split-profiler',
    website: 'https://github.com/abdelfatah-ashour/vite-plugin-split-profiler#readme',
  },
  source: {
    github: 'abdelfatah-ashour/vite-plugin-split-profiler',
    npm: '@luffyts/vite-plugin-split-profiler',
  },
})

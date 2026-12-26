import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@frontendcasebook/explain',
  description: 'Explain Lighthouse reports, axe results, HAR files, response headers, bundle stats, Chrome traces and logs in plain English, and fail a build when a dev-only module ships, with the fix and a link to the Frontend Casebook case for each problem.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'lighthouse',
    'axe',
    'har',
    'csp',
    'security-headers',
    'bundle-size',
    'webpack',
    'vite',
    'esbuild',
    'performance',
    'accessibility',
    'cli',
    'vite-plugin',
    'rollup-plugin',
  ],
  links: {
    github: 'https://github.com/AnimeshPandey/frontendcasebook',
    npm: 'https://www.npmjs.com/package/@frontendcasebook/explain',
    website: 'https://frontendcasebook.com/open-source/#explain',
  },
  source: {
    github: 'AnimeshPandey/frontendcasebook',
    npm: '@frontendcasebook/explain',
  },
})

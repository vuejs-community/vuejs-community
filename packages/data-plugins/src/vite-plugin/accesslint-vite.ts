import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@accesslint/vite',
  description: 'Audit the current page in Vite DevTools and Chrome DevTools MCP',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'vite-devtools',
    'accessibility',
    'a11y',
    'wcag',
    'accesslint',
    'mcp',
  ],
  links: {
    github: 'https://github.com/AccessLint/accesslint',
    npm: 'https://www.npmjs.com/package/@accesslint/vite',
    website: 'https://github.com/AccessLint/accesslint/tree/main/vite#readme',
  },
  source: {
    github: 'AccessLint/accesslint',
    npm: '@accesslint/vite',
  },
})

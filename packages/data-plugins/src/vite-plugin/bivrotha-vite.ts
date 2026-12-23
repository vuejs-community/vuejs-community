import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@bivrotha/vite',
  description: 'Vite plugin for Bivrotha: loader snippet with SRI, CSP output, tracking-plan check and secret scan at build time',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'bivrotha',
    'vite',
    'vite-plugin',
    'csp',
    'sri',
    'analytics',
  ],
  links: {
    github: 'https://github.com/bivrotha-dev/bivrotha-vite',
    npm: 'https://www.npmjs.com/package/@bivrotha/vite',
    website: 'https://github.com/bivrotha-dev/bivrotha-vite#readme',
  },
  source: {
    github: 'bivrotha-dev/bivrotha-vite',
    npm: '@bivrotha/vite',
  },
})

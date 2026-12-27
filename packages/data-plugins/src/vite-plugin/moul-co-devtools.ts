import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@moul-co/devtools',
  description: 'Dev-only TanStack Devtools shell and inspectors for @moul-co/tetra.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'lit',
    'tetra',
    'tanstack',
    'devtools',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/moul-co/tetra',
    npm: 'https://www.npmjs.com/package/@moul-co/devtools',
    website: 'https://tetra.moul.co/docs/packages/devtools',
  },
  source: {
    github: 'moul-co/tetra',
    npm: '@moul-co/devtools',
  },
})

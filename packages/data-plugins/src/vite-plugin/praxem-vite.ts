import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@praxem/vite',
  description: 'Vite dev-server plugin: runs a Noda app inside vite dev, mounts its routes and takes the socket upgrade.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'noda',
    'vite',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/Seraa-AI/noda',
    npm: 'https://www.npmjs.com/package/@praxem/vite',
    website: 'https://github.com/Seraa-AI/noda/tree/main/packages/vite#readme',
  },
  source: {
    github: 'Seraa-AI/noda',
    npm: '@praxem/vite',
  },
})

import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@praxem/vite',
  description: 'Vite dev-server plugin: runs a Praxem app inside vite dev, mounts its routes and takes the socket upgrade.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'praxem',
    'vite',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/Seraa-AI/praxem',
    npm: 'https://www.npmjs.com/package/@praxem/vite',
    website: 'https://github.com/Seraa-AI/praxem/tree/main/packages/vite#readme',
  },
  source: {
    github: 'Seraa-AI/praxem',
    npm: '@praxem/vite',
  },
})

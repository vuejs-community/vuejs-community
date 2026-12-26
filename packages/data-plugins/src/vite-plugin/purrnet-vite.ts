import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@purrnet/vite',
  description: 'A PurrNet Cheetah game in a Vite project: built as the dev server starts and on each save, its errors in Vite\'s overlay, and with the project\'s own build.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'multiplayer',
    'netcode',
    'rollback',
    'prediction',
    'deterministic',
    'game',
    'networking',
    'vite',
    'vite-plugin',
    'purrnet',
  ],
  links: {
    github: 'https://github.com/PurrNet/Cheetah',
    npm: 'https://www.npmjs.com/package/@purrnet/vite',
    website: 'https://purrnet.dev/docs/cheetah/three-js',
  },
  source: {
    github: 'PurrNet/Cheetah',
    npm: '@purrnet/vite',
  },
})

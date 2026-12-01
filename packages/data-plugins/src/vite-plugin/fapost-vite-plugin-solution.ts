import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@fapost/vite-plugin-solution',
  description: 'The Vite preset a FaPost Solution builds its prebuilt console UI bundle with: shared packages left to the console\'s import map, and fapost-ui.json written from the build.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'fapost',
    'vite',
    'vite-plugin',
    'vue',
    'inertia',
  ],
  links: {
    github: 'https://github.com/fapost-lab/vite-plugin-solution',
    npm: 'https://www.npmjs.com/package/@fapost/vite-plugin-solution',
    website: 'https://github.com/fapost-lab/vite-plugin-solution#readme',
  },
  source: {
    github: 'fapost-lab/vite-plugin-solution',
    npm: '@fapost/vite-plugin-solution',
  },
})

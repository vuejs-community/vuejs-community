import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@levia/vite-plugin',
  description: 'Vite plugin for Levia whole-program TSX compilation, pluggable backends, and HMR.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'levia',
    'vite',
    'vite-plugin',
    'tsx',
    'hmr',
  ],
  links: {
    github: 'https://github.com/Mutefish0/levia',
    npm: 'https://www.npmjs.com/package/@levia/vite-plugin',
    website: 'https://github.com/Mutefish0/levia#readme',
  },
  source: {
    github: 'Mutefish0/levia',
    npm: '@levia/vite-plugin',
  },
})

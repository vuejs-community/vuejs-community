import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@pulsec/vite',
  description: 'Ultra-fast Vite TypeScript/TSX/JSX transform plugin powered by pulsec.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'typescript',
    'tsx',
    'jsx',
    'compiler',
    'pulsec',
  ],
  links: {
    github: 'https://github.com/t-k/pulsec',
    npm: 'https://www.npmjs.com/package/@pulsec/vite',
    website: 'https://github.com/t-k/pulsec#readme',
  },
  source: {
    github: 't-k/pulsec',
    npm: '@pulsec/vite',
  },
})

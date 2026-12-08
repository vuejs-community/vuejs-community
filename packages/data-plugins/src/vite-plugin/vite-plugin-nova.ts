import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-nova',
  description: 'Build Laravel Nova tools, fields and cards with Vite instead of Laravel Mix',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'laravel',
    'nova',
    'laravel-nova',
    'laravel-mix',
  ],
  links: {
    github: 'https://github.com/atymic/vite-plugin-nova',
    npm: 'https://www.npmjs.com/package/vite-plugin-nova',
    website: 'https://github.com/atymic/vite-plugin-nova#readme',
  },
  source: {
    github: 'atymic/vite-plugin-nova',
    npm: 'vite-plugin-nova',
  },
})

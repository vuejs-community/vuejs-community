import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@sunglint/compiler',
  description: 'Setup-once TSX and Tailwind compiler for Sunglint (Vite plugin, Bun preload, and browser compiler).',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'sunglint',
    'compiler',
    'tsx',
    'vite-plugin',
    'bun',
  ],
  links: {
    github: 'https://github.com/sunglint-ui/sunglint',
    npm: 'https://www.npmjs.com/package/@sunglint/compiler',
    website: 'https://sunglint-ui.github.io/sunglint/',
  },
  source: {
    github: 'sunglint-ui/sunglint',
    npm: '@sunglint/compiler',
  },
})

import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@elyx-design/vite-plugin-tokens',
  description: 'Vite plugin for compiling Elyx design tokens into CSS custom properties and TypeScript declarations',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'elyx',
    'design-tokens',
    'css-variables',
    'typescript',
  ],
  links: {
    github: 'https://github.com/elyx-design/elyx',
    npm: 'https://www.npmjs.com/package/@elyx-design/vite-plugin-tokens',
    website: 'https://elyx.design',
  },
  source: {
    github: 'elyx-design/elyx',
    npm: '@elyx-design/vite-plugin-tokens',
  },
})

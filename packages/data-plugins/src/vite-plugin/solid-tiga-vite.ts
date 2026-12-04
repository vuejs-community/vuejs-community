import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@solid-tiga/vite',
  description: 'Vite plugin that compiles Solid JSX for Tiga and the DOM in the same file.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'jsx',
    'solid',
    'three.js',
    'vite',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/refracts-systems/tiga',
    npm: 'https://www.npmjs.com/package/@solid-tiga/vite',
    website: 'https://github.com/refracts-systems/tiga/tree/main/packages/vite#readme',
  },
  source: {
    github: 'refracts-systems/tiga',
    npm: '@solid-tiga/vite',
  },
})

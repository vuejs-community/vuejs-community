import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-blood',
  description: 'Import .blood files from TypeScript, compiled to WebAssembly with generated types',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'blood',
    'webassembly',
    'wasm',
    'typescript',
  ],
  links: {
    github: 'https://github.com/blazee5/vite-plugin-blood',
    npm: 'https://www.npmjs.com/package/vite-plugin-blood',
    website: 'https://github.com/blazee5/vite-plugin-blood#readme',
  },
  source: {
    github: 'blazee5/vite-plugin-blood',
    npm: 'vite-plugin-blood',
  },
})

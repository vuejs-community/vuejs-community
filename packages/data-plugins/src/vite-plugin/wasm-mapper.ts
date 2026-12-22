import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'wasm-mapper',
  description: 'Import hand-written WebAssembly text (.wat) and .wasm files from TypeScript with typed exports. TypeScript 7.1 content mapper, Vite plugin, Node hooks.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'webassembly',
    'wat',
    'wasm',
    'typescript',
    'content-mapper',
    'vite-plugin',
    'simd',
  ],
  links: {
    github: 'https://github.com/remorses/wasm-mapper',
    npm: 'https://www.npmjs.com/package/wasm-mapper',
    website: 'https://github.com/remorses/wasm-mapper',
  },
  source: {
    github: 'remorses/wasm-mapper',
    npm: 'wasm-mapper',
  },
})

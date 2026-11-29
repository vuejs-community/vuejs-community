import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@yusukebe/vaku',
  description: 'Run Raku on V8: a RakuAST-to-JavaScript compiler and Vite plugin (no WASM)',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'raku',
    'perl6',
    'vite',
    'vite-plugin',
    'compiler',
    'rakuast',
  ],
  links: {
    github: 'https://github.com/yusukebe/vaku',
    npm: 'https://www.npmjs.com/package/@yusukebe/vaku',
    website: 'https://github.com/yusukebe/vaku',
  },
  source: {
    github: 'yusukebe/vaku',
    npm: '@yusukebe/vaku',
  },
})

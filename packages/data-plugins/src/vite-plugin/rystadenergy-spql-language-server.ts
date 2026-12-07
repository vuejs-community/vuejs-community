import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@rystadenergy/spql-language-server',
  description: 'The SPQL language server for web pages: its WebAssembly build in a Web Worker for any editor\'s LSP client, the semantic token legend and decoder, the language settings, and a Vite plugin that serves the build.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'spql',
    'spektra',
    'language-server',
    'lsp',
    'webassembly',
    'web-worker',
    'vite-plugin',
    'codemirror',
    'monaco',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/@rystadenergy/spql-language-server',
  },
  source: {
    npm: '@rystadenergy/spql-language-server',
  },
})

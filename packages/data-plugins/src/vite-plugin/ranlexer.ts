import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'ranlexer',
  description: 'Lightweight pure-TypeScript (~10 kB gzip, zero-WASM) WGSL/WESL, TypeScript & JavaScript toolkit: W3C Table 15.4.1 struct reflector, Uniform Buffer writer, static shader linter, CLI, and type stripper',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'wgsl',
    'wesl',
    'webgpu',
    'shader',
    'linter',
    'reflector',
    'vite-plugin',
    'frontend',
    'build-tool',
    'transpiler',
    'es6',
    'transpile',
    'compiler',
    'ast',
    'parser',
    'tokenizer',
    'token',
  ],
  links: {
    github: 'https://github.com/chaxus/ranlexer',
    npm: 'https://www.npmjs.com/package/ranlexer',
    website: 'https://lexer.chaxus.com/',
  },
  source: {
    github: 'chaxus/ranlexer',
    npm: 'ranlexer',
  },
})

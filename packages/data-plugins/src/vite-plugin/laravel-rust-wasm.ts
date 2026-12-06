import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'laravel-rust-wasm',
  description: 'Run a Laravel Rust app, compiled to WebAssembly (WASIX), in the browser.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'laravel',
    'laravel-rust',
    'wasm',
    'wasix',
    'webassembly',
    'browser',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/mateffy/laravel-rust-wasm',
    npm: 'https://www.npmjs.com/package/laravel-rust-wasm',
    website: 'https://laravel-rust-wasm.mateffy.org',
  },
  source: {
    github: 'mateffy/laravel-rust-wasm',
    npm: 'laravel-rust-wasm',
  },
})

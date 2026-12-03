import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@haishan-dev/vite-plugin-moonbit',
  description: 'Vite plugin for MoonBit: import MoonBit packages in TS/JS, build to wasm-gc or js',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'moonbit',
    'vite',
    'vite-plugin',
    'wasm',
    'wasm-gc',
  ],
  links: {
    github: 'https://github.com/haishan-dev/vite-plugin-moonbit',
    npm: 'https://www.npmjs.com/package/@haishan-dev/vite-plugin-moonbit',
    website: 'https://github.com/haishan-dev/vite-plugin-moonbit#readme',
  },
  source: {
    github: 'haishan-dev/vite-plugin-moonbit',
    npm: '@haishan-dev/vite-plugin-moonbit',
  },
})

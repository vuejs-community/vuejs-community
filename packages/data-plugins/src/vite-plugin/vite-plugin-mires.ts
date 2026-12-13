import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-mires',
  description: 'Zero-dependency Vite plugin for compiling Rust crates to native JavaScript ESM with Mires',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'rust',
    'mires',
    'esm',
  ],
  links: {
    github: 'https://github.com/GoldStrikeArch/mires',
    npm: 'https://www.npmjs.com/package/vite-plugin-mires',
    website: 'https://github.com/GoldStrikeArch/mires#readme',
  },
  source: {
    github: 'GoldStrikeArch/mires',
    npm: 'vite-plugin-mires',
  },
})

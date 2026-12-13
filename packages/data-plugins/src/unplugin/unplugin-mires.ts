import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'unplugin-mires',
  description: 'Zero-dependency bundler plugins for compiling Rust crates to native JavaScript ESM with Mires (Vite, Rollup, esbuild, Webpack, Next.js, and Bun)',
  icon: 'icon:dark-unplugin',
  category: 'plugin',
  types: [
    'unplugin',
  ],
  tags: [
    'mires',
    'rust',
    'esm',
    'unplugin',
    'vite',
    'rollup',
    'esbuild',
    'webpack',
    'nextjs',
    'bun',
  ],
  links: {
    github: 'https://github.com/GoldStrikeArch/mires',
    npm: 'https://www.npmjs.com/package/unplugin-mires',
    website: 'https://github.com/GoldStrikeArch/mires#readme',
  },
  source: {
    github: 'GoldStrikeArch/mires',
    npm: 'unplugin-mires',
  },
})

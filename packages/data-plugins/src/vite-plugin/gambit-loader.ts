import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'gambit-loader',
  description: 'Import Gambit Scheme files in webpack, rspack, vite and rollup',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'gambit',
    'scheme',
    'lisp',
    'webpack',
    'loader',
    'vite-plugin',
    'rollup-plugin',
  ],
  links: {
    github: 'https://github.com/gambit/gambit',
    npm: 'https://www.npmjs.com/package/gambit-loader',
    website: 'https://gambitscheme.org',
  },
  source: {
    github: 'gambit/gambit',
    npm: 'gambit-loader',
  },
})

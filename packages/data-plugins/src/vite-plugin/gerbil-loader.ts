import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'gerbil-loader',
  description: 'Import Gerbil Scheme modules in JavaScript with webpack, rspack, vite and rollup',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'gerbil',
    'scheme',
    'lisp',
    'webpack',
    'loader',
    'vite-plugin',
    'rollup-plugin',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/gerbil-loader',
    website: 'https://cons.io',
  },
  source: {
    npm: 'gerbil-loader',
  },
})

import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'uxdsl',
  description: 'UXDSL: a CSS dialect where breakpoints belong to the theme, not to components. Compiler (PostCSS plugin), CLI, Vite plugin, Webpack loader and browser theme runtime in one package.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'uxdsl',
    'css',
    'postcss',
    'postcss-plugin',
    'design-system',
    'design-tokens',
    'theme',
    'responsive',
    'vite-plugin',
    'webpack-loader',
  ],
  links: {
    github: 'https://github.com/rsantoyo-dev/uxdsl',
    npm: 'https://www.npmjs.com/package/uxdsl',
    website: 'https://uxdsl.io',
  },
  source: {
    github: 'rsantoyo-dev/uxdsl',
    npm: 'uxdsl',
  },
})

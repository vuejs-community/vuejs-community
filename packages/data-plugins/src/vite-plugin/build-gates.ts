import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'build-gates',
  description: 'Compile-time environment gates for JavaScript and TypeScript: env() becomes true or false for one target per build, and a build without the plugin fails.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'build-time',
    'compile-time',
    'feature-flags',
    'environments',
    'webpack-plugin',
    'rspack-plugin',
    'rollup-plugin',
    'vite-plugin',
    'esbuild-plugin',
    'eslint-plugin',
    'jest',
    'dead-code-elimination',
  ],
  links: {
    github: 'https://github.com/gooptaa/build-gates',
    npm: 'https://www.npmjs.com/package/build-gates',
    website: 'https://github.com/gooptaa/build-gates#readme',
  },
  source: {
    github: 'gooptaa/build-gates',
    npm: 'build-gates',
  },
})

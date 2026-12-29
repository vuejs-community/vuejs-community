import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@jobet1995/compiler',
  description: 'JSX and .trs single-file component compilation, AST transforms, static analysis, and code generation for Tarsier.js, built on the TypeScript compiler API.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'tarsierjs',
    'compiler',
    'jsx',
    'single-file-components',
    'sfc',
    'vite-plugin',
    'typescript',
  ],
  links: {
    github: 'https://github.com/jobet1995/tarsierjs',
    npm: 'https://www.npmjs.com/package/@jobet1995/compiler',
    website: 'https://github.com/jobet1995/tarsierjs#readme',
  },
  source: {
    github: 'jobet1995/tarsierjs',
    npm: '@jobet1995/compiler',
  },
})

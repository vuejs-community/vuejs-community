import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@ark/aot',
  description: 'Precompiles arktype definitions when you build, so no parser ships and nothing compiles at runtime',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'arktype',
    'typescript',
    'validation',
    'precompile',
    'aot',
    'vite',
    'vite-plugin',
    'rollup',
    'webpack',
    'esbuild',
    'unplugin',
  ],
  links: {
    github: 'https://github.com/arktypeio/arktype',
    npm: 'https://www.npmjs.com/package/@ark/aot',
    website: 'https://arktype.io/docs/precompile',
  },
  source: {
    github: 'arktypeio/arktype',
    npm: '@ark/aot',
  },
})

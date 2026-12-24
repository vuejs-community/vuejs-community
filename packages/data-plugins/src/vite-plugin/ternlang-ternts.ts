import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@ternlang/ternts',
  description: 'TypeScript to JavaScript as tsc emits it, 6-45x faster, and a dev server with Tailwind built in that runs Vite plugins without Node: one native binary.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'typescript',
    'transpiler',
    'compiler',
    'nestjs',
    'decorators',
    'emitDecoratorMetadata',
    'jsx',
    'tsc',
    'swc',
    'esbuild',
    'dev-server',
    'react',
    'vue',
    'svelte',
    'solid',
    'vite',
    'vite-plugin',
    'hmr',
    'fast-refresh',
    'tailwindcss',
  ],
  links: {
    github: 'https://github.com/Ternlang-tn/ternts',
    npm: 'https://www.npmjs.com/package/@ternlang/ternts',
    website: 'https://ternlang.dev/ts/',
  },
  source: {
    github: 'Ternlang-tn/ternts',
    npm: '@ternlang/ternts',
  },
})

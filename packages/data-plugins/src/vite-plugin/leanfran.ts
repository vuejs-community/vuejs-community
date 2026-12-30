import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'leanfran',
  description: 'Write and prove functions in Lean 4, run them as TypeScript: Lean blocks in TypeScript modules, Standard Schema for Lean types, TypeScript functions verified in Lean',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'lean4',
    'typescript',
    'compiler',
    'formal-verification',
    'standard-schema',
    'zod',
    'property-based-testing',
    'content-mapper',
    'mcp',
    'unplugin',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/conao3/lean-leanfran',
    npm: 'https://www.npmjs.com/package/leanfran',
    website: 'https://github.com/conao3/lean-leanfran',
  },
  source: {
    github: 'conao3/lean-leanfran',
    npm: 'leanfran',
  },
})

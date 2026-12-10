import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@rpc-effect/codegen',
  description: 'Schema code generator, CLI, and bundler plugins for rpc-effect routers',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'cli',
    'codegen',
    'effect',
    'rpc',
    'trpc',
    'typescript',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/rpc-effect/rpc-effect',
    npm: 'https://www.npmjs.com/package/@rpc-effect/codegen',
    website: 'https://rpc-effect.vercel.app/guide/advanced/codegen',
  },
  source: {
    github: 'rpc-effect/rpc-effect',
    npm: '@rpc-effect/codegen',
  },
})

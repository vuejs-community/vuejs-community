import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@stillflow/compiler',
  description: 'Deterministic IDEF0 / Design-by-Contract graph compiler for Virtual DOM-free UI engines',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'compiler',
    'graph-rewriting',
    'idef0',
    'vite-plugin',
    'soa',
    'stillflow',
    'no-vdom',
  ],
  links: {
    github: 'https://github.com/SampleUserD/Stillflow.Engine-Compiler',
    npm: 'https://www.npmjs.com/package/@stillflow/compiler',
    website: 'https://github.com/SampleUserD/Stillflow.Engine-Compiler#readme',
  },
  source: {
    github: 'SampleUserD/Stillflow.Engine-Compiler',
    npm: '@stillflow/compiler',
  },
})

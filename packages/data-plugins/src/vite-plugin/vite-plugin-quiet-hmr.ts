import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-quiet-hmr',
  description: 'Hold Vite hot updates until the project goes quiet, then send them as one. For when an AI agent, a codemod or a branch switch edits many files.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'hmr',
    'hot-reload',
    'debounce',
    'ai',
    'agents',
  ],
  links: {
    github: 'https://github.com/rushi/vite-plugin-quiet-hmr',
    npm: 'https://www.npmjs.com/package/vite-plugin-quiet-hmr',
    website: 'https://github.com/rushi/vite-plugin-quiet-hmr#readme',
  },
  source: {
    github: 'rushi/vite-plugin-quiet-hmr',
    npm: 'vite-plugin-quiet-hmr',
  },
})

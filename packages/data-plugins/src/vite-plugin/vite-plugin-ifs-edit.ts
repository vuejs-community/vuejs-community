import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-ifs-edit',
  description: 'Vite build plugin for IFS visual local editing: non-destructive source instrumentation, compact manifest indexing, offline binding resolution, and client edit runtime.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'react',
    'visual-editor',
    'ifs',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/vite-plugin-ifs-edit',
  },
  source: {
    npm: 'vite-plugin-ifs-edit',
  },
})

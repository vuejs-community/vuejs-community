import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-ifs-edit',
  description: 'Vite build plugin for IFS visual local editing (React & HTML): non-destructive L1 instrumentation, L2 dependency-graph literal lookup, and zero-Babel client runtime.',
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

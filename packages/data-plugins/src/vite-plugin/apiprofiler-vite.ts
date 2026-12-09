import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@apiprofiler/vite',
  description: 'Vite plugin of apiprofiler, a per-request profiler for JavaScript backends: the toolbar in a frontend served by Vite, with the profile of each API call.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'profiler',
    'vite',
    'vite-plugin',
    'debug-toolbar',
    'api',
  ],
  links: {
    github: 'https://github.com/jul6art/apiprofiler',
    npm: 'https://www.npmjs.com/package/@apiprofiler/vite',
    website: 'https://github.com/jul6art/apiprofiler#readme',
  },
  source: {
    github: 'jul6art/apiprofiler',
    npm: '@apiprofiler/vite',
  },
})

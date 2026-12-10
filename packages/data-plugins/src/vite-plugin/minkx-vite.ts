import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@minkx/vite',
  description: 'Unified Vite plugin collection for @minkx/* (including check-updates for detecting deployed web app updates via content-hash manifests and ETag fallback).',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'vite-plugins',
    'check-updates',
    'version-check',
    'web-updates',
    'etag',
    'manifest',
    'spa',
    'shadow-dom',
  ],
  links: {
    github: 'https://github.com/LinAsan-1205/mink-ui',
    npm: 'https://www.npmjs.com/package/@minkx/vite',
    website: 'https://github.com/LinAsan-1205/mink-ui#readme',
  },
  source: {
    github: 'LinAsan-1205/mink-ui',
    npm: '@minkx/vite',
  },
})

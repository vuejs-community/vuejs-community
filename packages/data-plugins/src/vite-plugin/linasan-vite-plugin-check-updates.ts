import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@linasan/vite-plugin-check-updates',
  description: 'Vite plugin and zero-dependency browser monitor for detecting deployed web app updates via content-hash manifests and ETag fallback.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'check-updates',
    'version-check',
    'web-updates',
    'etag',
    'manifest',
    'spa',
    'shadow-dom',
  ],
  links: {
    github: 'https://github.com/LinAsan-1205/linasan-ui',
    npm: 'https://www.npmjs.com/package/@linasan/vite-plugin-check-updates',
    website: 'https://github.com/LinAsan-1205/linasan-ui#readme',
  },
  source: {
    github: 'LinAsan-1205/linasan-ui',
    npm: '@linasan/vite-plugin-check-updates',
  },
})

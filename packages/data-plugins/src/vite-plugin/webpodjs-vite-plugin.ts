import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@webpodjs/vite-plugin',
  description: 'Vite plugin for webpod: cross-origin isolation headers, engine / Worker / image hosting, and a ready-made bootPod()',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'webpod',
    'vite',
    'vite-plugin',
    'cross-origin-isolation',
  ],
  links: {
    github: 'https://github.com/mirrorange/webpod',
    npm: 'https://www.npmjs.com/package/@webpodjs/vite-plugin',
    website: 'https://github.com/mirrorange/webpod/tree/main/packages/vite-plugin#readme',
  },
  source: {
    github: 'mirrorange/webpod',
    npm: '@webpodjs/vite-plugin',
  },
})

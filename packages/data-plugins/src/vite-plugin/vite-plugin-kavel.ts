import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-kavel',
  description: 'Vite plugin exposing virtual:kavel/config and build-time helpers for Kavel AI media and music studio integrations.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'kavel',
    'ai-music',
    'ai-video',
    'ai-image',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/vite-plugin-kavel',
    website: 'https://www.kavel.ai/music',
  },
  source: {
    npm: 'vite-plugin-kavel',
  },
})

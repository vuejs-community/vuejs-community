import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@micrograph/vite',
  description: 'Vite plugin that turns imported images into responsive WebP, JPEG and PNG copies',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'image',
    'responsive-images',
    'srcset',
    'webp',
    'blurhash',
    'micrograph',
  ],
  links: {
    github: 'https://github.com/jrmybtlr/micrograph',
    npm: 'https://www.npmjs.com/package/@micrograph/vite',
    website: 'https://micrograph.dev/docs/vite/',
  },
  source: {
    github: 'jrmybtlr/micrograph',
    npm: '@micrograph/vite',
  },
})

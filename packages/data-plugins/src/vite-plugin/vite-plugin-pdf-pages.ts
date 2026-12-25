import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-pdf-pages',
  description: 'Import PDF pages as WebP assets in Vite and ImageMetadata in Astro',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'astro',
    'pdf',
    'pdfium',
    'webp',
  ],
  links: {
    github: 'https://github.com/iseki0/vite-plugin-pdf-pages',
    npm: 'https://www.npmjs.com/package/vite-plugin-pdf-pages',
    website: 'https://github.com/iseki0/vite-plugin-pdf-pages#readme',
  },
  source: {
    github: 'iseki0/vite-plugin-pdf-pages',
    npm: 'vite-plugin-pdf-pages',
  },
})

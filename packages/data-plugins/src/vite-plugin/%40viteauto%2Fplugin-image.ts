import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@viteauto/plugin-image',
  description: 'Self-contained build-time image optimization for Vite: in-place compression, metadata stripping, and optional WebP/AVIF, srcset, LQIP and HTML rewriting.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'image',
    'image-optimization',
    'sharp',
    'webp',
    'avif',
    'lqip',
    'srcset',
  ],
  links: {
    github: 'https://github.com/viteauto/viteauto-plugin-image',
    npm: 'https://www.npmjs.com/package/@viteauto/plugin-image',
    website: 'https://github.com/viteauto/viteauto-plugin-image#readme',
  },
  source: {
    github: 'viteauto/viteauto-plugin-image',
    npm: '@viteauto/plugin-image',
  },
})

import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@sctg/smart-cdn',
  description: 'Hashed, access-controlled photo CDN on Cloudflare Workers with in-browser image search',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'cloudflare',
    'workers',
    'cdn',
    'images',
    'vite-plugin',
    'image-search',
  ],
  links: {
    github: 'https://github.com/sctg-development/sctg-smart-cdn',
    npm: 'https://www.npmjs.com/package/@sctg/smart-cdn',
    website: 'https://github.com/sctg-development/sctg-smart-cdn#readme',
  },
  source: {
    github: 'sctg-development/sctg-smart-cdn',
    npm: '@sctg/smart-cdn',
  },
})

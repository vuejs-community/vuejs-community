import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'void-plugin-cdt',
  description: 'Compression Dictionary Transport for Void apps on Cloudflare Workers using prebuilt shared and previous-version Brotli dictionaries.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'void',
    'vite-plugin',
    'cloudflare-workers',
    'brotli',
    'compression-dictionary-transport',
    'dcb',
  ],
  links: {
    github: 'https://github.com/mizchi/void-plugin-cdt',
    npm: 'https://www.npmjs.com/package/void-plugin-cdt',
    website: 'https://github.com/mizchi/void-plugin-cdt#readme',
  },
  source: {
    github: 'mizchi/void-plugin-cdt',
    npm: 'void-plugin-cdt',
  },
})

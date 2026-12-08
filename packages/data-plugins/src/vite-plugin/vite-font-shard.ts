import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-font-shard',
  description: 'Split large fonts into browser-ready WOFF2 shards during Vite development and builds.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'cjk',
    'font',
    'font-split',
    'font-subset',
    'unicode-range',
    'vite',
    'vite-plugin',
    'woff2',
  ],
  links: {
    github: 'https://github.com/syhily/font-shard',
    npm: 'https://www.npmjs.com/package/vite-font-shard',
    website: 'https://github.com/syhily/font-shard/tree/main/packages/vite-font-shard#readme',
  },
  source: {
    github: 'syhily/font-shard',
    npm: 'vite-font-shard',
  },
})

import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-krapfli',
  description: 'Vite and Rollup plugin that precompresses build output to .br files with the krapfli Brotli encoder.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'rollup-plugin',
    'brotli',
    'compression',
    'krapfli',
    'precompress',
  ],
  links: {
    github: 'https://github.com/ymeadows/krapfli',
    npm: 'https://www.npmjs.com/package/vite-plugin-krapfli',
    website: 'https://github.com/ymeadows/krapfli/tree/main/integrations/vite#readme',
  },
  source: {
    github: 'ymeadows/krapfli',
    npm: 'vite-plugin-krapfli',
  },
})

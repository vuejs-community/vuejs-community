import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@bnana-phone/kit',
  description: 'The types and the Vite plugin for custom apps of the Bnana Phone for americasm.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'react',
    'vite-plugin',
    'phone',
    'americasm',
  ],
  links: {
    github: 'https://github.com/fynnhaupt/bnana-phone-sdk',
    npm: 'https://www.npmjs.com/package/@bnana-phone/kit',
  },
  source: {
    github: 'fynnhaupt/bnana-phone-sdk',
    npm: '@bnana-phone/kit',
  },
})

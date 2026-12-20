import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@comet-speedtest/mock',
  description: 'Local loopback speed test endpoints for Comet: a Vite plugin and a Node request handler.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'mock',
    'speed-test',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/firemonster612/comet-speedtest',
    npm: 'https://www.npmjs.com/package/@comet-speedtest/mock',
    website: 'https://github.com/firemonster612/comet-speedtest/tree/main/packages/mock#readme',
  },
  source: {
    github: 'firemonster612/comet-speedtest',
    npm: '@comet-speedtest/mock',
  },
})

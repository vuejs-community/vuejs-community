import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@ambitiondev/vite-cookiebot',
  description: 'Vite plugin that adds Cookiebot to your HTML, so it can block scripts before consent',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'cookiebot',
    'vite',
    'vite-plugin',
    'ambitiondev',
  ],
  links: {
    github: 'https://github.com/ambitiondev/cookiebot',
    npm: 'https://www.npmjs.com/package/@ambitiondev/vite-cookiebot',
    website: 'https://cookiebot.ambitiondev.io',
  },
  source: {
    github: 'ambitiondev/cookiebot',
    npm: '@ambitiondev/vite-cookiebot',
  },
})

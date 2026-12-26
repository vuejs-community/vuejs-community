import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@trywink/vite',
  description: 'Wink in your Vite project while you develop: point at the page, say what to change, and your own coding agent does it.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'wink',
    'vite-plugin',
    'coding-agent',
    'feedback',
    'development',
  ],
  links: {
    github: 'https://github.com/trywink/wink-sdk',
    npm: 'https://www.npmjs.com/package/@trywink/vite',
    website: 'https://trywink.dev',
  },
  source: {
    github: 'trywink/wink-sdk',
    npm: '@trywink/vite',
  },
})

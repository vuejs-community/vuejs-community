import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@okeru/okeru',
  description: 'Makes a web app installable and usable offline, whatever it is built with. No dependencies.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'pwa',
    'progressive-web-app',
    'service-worker',
    'offline',
    'manifest',
    'vite-plugin',
    'nextjs',
    'nuxt',
    'sveltekit',
    'astro',
    'hono',
  ],
  links: {
    github: 'https://github.com/aozame-io/okeru',
    npm: 'https://www.npmjs.com/package/@okeru/okeru',
    website: 'https://github.com/aozame-io/okeru#readme',
  },
  source: {
    github: 'aozame-io/okeru',
    npm: '@okeru/okeru',
  },
})

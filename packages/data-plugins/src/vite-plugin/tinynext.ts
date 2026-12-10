import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'tinynext',
  description: 'Write Next.js, ship zero JavaScript by default. Hydrates with Preact when needed.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'app-router',
    'cloudflare-workers',
    'islands',
    'nextjs',
    'preact',
    'static-site',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/shipmentsh/tinynext',
    npm: 'https://www.npmjs.com/package/tinynext',
    website: 'https://tinynext.dev',
  },
  source: {
    github: 'shipmentsh/tinynext',
    npm: 'tinynext',
  },
})

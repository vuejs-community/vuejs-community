import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'memberzo',
  description: 'Members-only content for your site: wrap it, build as usual, and only logged-in members can read it. Astro, Next.js, React (Vite) and plain HTML.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'astro-integration',
    'members-only',
    'membership',
    'nextjs',
    'paywall',
    'react',
    'vite-plugin',
    'withastro',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/memberzo',
    website: 'https://memberzo.com',
  },
  source: {
    npm: 'memberzo',
  },
})

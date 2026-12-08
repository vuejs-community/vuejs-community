import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@affiscout/vite',
  description: 'Affiscout Auto Links for any Vite site, served from your own domain so adblockers can\'t block it.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'affiscout',
    'affiliate',
    'auto links',
    'vite',
    'vite-plugin',
    'adblock',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/@affiscout/vite',
    website: 'https://affiscout.com',
  },
  source: {
    npm: '@affiscout/vite',
  },
})

import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@moritzloewenstein/vite-plugin-rsync',
  description: '',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/MoritzLoewenstein/vite-plugins',
    npm: 'https://www.npmjs.com/package/@moritzloewenstein/vite-plugin-rsync',
    website: 'https://github.com/MoritzLoewenstein/vite-plugins#readme',
  },
  source: {
    github: 'MoritzLoewenstein/vite-plugins',
    npm: '@moritzloewenstein/vite-plugin-rsync',
  },
  stats: {
    stars: 1,
    downloads: {
      monthly: 25,
      weekly: 6,
    },
  },
})

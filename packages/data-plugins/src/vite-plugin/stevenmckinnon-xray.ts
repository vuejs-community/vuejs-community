import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@stevenmckinnon/xray',
  description: 'See which design token each computed style in your running app comes from, and which hardcoded values only work in one theme or density.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'nextjs',
    'design-tokens',
    'design-system',
    'css-custom-properties',
    'devtools',
    'theming',
    'dark-mode',
  ],
  links: {
    github: 'https://github.com/stevenmckinnon/xray',
    npm: 'https://www.npmjs.com/package/@stevenmckinnon/xray',
    website: 'https://xray-styles.vercel.app',
  },
  source: {
    github: 'stevenmckinnon/xray',
    npm: '@stevenmckinnon/xray',
  },
  stats: {
    stars: 0,
    downloads: {
      monthly: 285,
      weekly: 4,
    },
  },
})

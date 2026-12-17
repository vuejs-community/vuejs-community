import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@edgeone/react-router',
  description: 'EdgeOne adapter for React Router v7 / v8 framework',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'react-router',
    'edgeone',
    'adapter',
    'ssr',
  ],
  links: {
    github: 'https://github.com/TencentEdgeOne/vite-adapter',
    npm: 'https://www.npmjs.com/package/@edgeone/react-router',
    website: 'https://github.com/TencentEdgeOne/vite-adapter#readme',
  },
  source: {
    github: 'TencentEdgeOne/vite-adapter',
    npm: '@edgeone/react-router',
  },
  stats: {
    stars: 0,
    downloads: {
      monthly: 209,
      weekly: 23,
    },
  },
})

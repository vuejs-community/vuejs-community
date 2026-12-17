import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@edgeone/vite-core',
  description: 'Core adapter plugin for EdgeOne platform - handles build artifacts, bundling, and deployment configuration',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'edgeone',
    'adapter',
    'core',
  ],
  links: {
    github: 'https://github.com/TencentEdgeOne/vite-adapter',
    npm: 'https://www.npmjs.com/package/@edgeone/vite-core',
    website: 'https://github.com/TencentEdgeOne/vite-adapter#readme',
  },
  source: {
    github: 'TencentEdgeOne/vite-adapter',
    npm: '@edgeone/vite-core',
  },
  stats: {
    stars: 0,
    downloads: {
      monthly: 522,
      weekly: 77,
    },
  },
})

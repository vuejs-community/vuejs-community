import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-mediasweep',
  description: 'Tree-shake and prune unreferenced public media assets from production Vite dist/ builds',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'tree-shaking',
    'public',
    'prune',
    'assets',
    'media',
    'clean',
  ],
  links: {
    github: 'https://github.com/prasanthoyasco/vite-public-prune',
    npm: 'https://www.npmjs.com/package/vite-plugin-mediasweep',
    website: 'https://github.com/prasanthoyasco/vite-public-prune#readme',
  },
  source: {
    github: 'prasanthoyasco/vite-public-prune',
    npm: 'vite-plugin-mediasweep',
  },
})

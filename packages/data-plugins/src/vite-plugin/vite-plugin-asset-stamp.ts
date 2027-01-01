import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-asset-stamp',
  description: 'Injects a deterministic build stamp (git SHA + timestamp) into Vite bundles.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'build',
    'stamp',
    'asset',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/vite-plugin-asset-stamp',
  },
  source: {
    npm: 'vite-plugin-asset-stamp',
  },
})

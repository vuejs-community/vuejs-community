import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'unplugin-offline',
  description: 'Generate a native offline service worker from build assets or a static site directory',
  icon: 'icon:dark-unplugin',
  category: 'plugin',
  types: [
    'unplugin',
  ],
  tags: [
    'esbuild',
    'offline',
    'precache',
    'rolldown',
    'rollup',
    'rspack',
    'service-worker',
    'unplugin',
    'vite',
    'webpack',
  ],
  links: {
    github: 'https://github.com/ntnyq/unplugin-offline',
    npm: 'https://www.npmjs.com/package/unplugin-offline',
    website: 'https://github.com/ntnyq/unplugin-offline#readme',
  },
  source: {
    github: 'ntnyq/unplugin-offline',
    npm: 'unplugin-offline',
  },
})

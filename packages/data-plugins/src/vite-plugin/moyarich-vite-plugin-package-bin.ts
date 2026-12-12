import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@moyarich/vite-plugin-package-bin',
  description: 'Vite plugin for building package.json bin entries as standalone Node.js executables.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'cli',
    'package-bin',
    'nodejs',
  ],
  links: {
    github: 'https://github.com/moyarich/vite-plugin-package-bin',
    npm: 'https://www.npmjs.com/package/@moyarich/vite-plugin-package-bin',
    website: 'https://github.com/moyarich/vite-plugin-package-bin#readme',
  },
  source: {
    github: 'moyarich/vite-plugin-package-bin',
    npm: '@moyarich/vite-plugin-package-bin',
  },
})

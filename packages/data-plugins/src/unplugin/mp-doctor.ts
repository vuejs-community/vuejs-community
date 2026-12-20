import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'mp-doctor',
  description: 'Diagnose compatibility, dependencies, and bundle issues in mini program build artifacts.',
  icon: 'icon:dark-unplugin',
  category: 'plugin',
  types: [
    'unplugin',
  ],
  tags: [
    'compatibility',
    'miniprogram',
    'mp-weixin',
    'uni-app',
    'unplugin',
    'vite',
  ],
  links: {
    github: 'https://github.com/ntnyq/mp-doctor',
    npm: 'https://www.npmjs.com/package/mp-doctor',
    website: 'https://github.com/ntnyq/mp-doctor#readme',
  },
  source: {
    github: 'ntnyq/mp-doctor',
    npm: 'mp-doctor',
  },
})

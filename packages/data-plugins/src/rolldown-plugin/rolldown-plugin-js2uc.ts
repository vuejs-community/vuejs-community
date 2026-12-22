import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'rolldown-plugin-js2uc',
  description: 'Rolldown plugin that converts supported JavaScript/TypeScript bundle output into ucode-compatible source',
  icon: 'logos:rolldown-icon',
  category: 'plugin',
  types: [
    'rolldown-plugin',
  ],
  tags: [
    'rolldown',
    'rolldown-plugin',
    'plugin',
    'openwrt',
    'typescript',
    'ucode',
  ],
  links: {
    github: 'https://github.com/alexeyandkartashov/ucode.ts',
    npm: 'https://www.npmjs.com/package/rolldown-plugin-js2uc',
  },
  source: {
    github: 'alexeyandkartashov/ucode.ts',
    npm: 'rolldown-plugin-js2uc',
  },
})

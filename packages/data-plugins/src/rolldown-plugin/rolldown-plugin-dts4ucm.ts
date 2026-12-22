import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'rolldown-plugin-dts4ucm',
  description: 'Rolldown plugin that converts generated TypeScript declaration files into ucode module declarations (UCM)',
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
    npm: 'https://www.npmjs.com/package/rolldown-plugin-dts4ucm',
  },
  source: {
    github: 'alexeyandkartashov/ucode.ts',
    npm: 'rolldown-plugin-dts4ucm',
  },
})

import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@rollup/plugin-auto-install',
  description: 'Automatically install dependencies that are imported by a bundle',
  icon: 'logos:rollupjs',
  category: 'plugin',
  types: [
    'rollup-plugin',
  ],
  tags: [
    'rollup',
    'plugin',
    'auto',
    'install',
    'npm',
    'modules',
    'rollup-plugin',
  ],
  links: {
    github: 'https://github.com/rollup/plugins',
    npm: 'https://www.npmjs.com/package/@rollup/plugin-auto-install',
    website: 'https://github.com/rollup/plugins/tree/master/packages/auto-install/#readme',
  },
  source: {
    github: 'rollup/plugins',
    npm: '@rollup/plugin-auto-install',
  },
})

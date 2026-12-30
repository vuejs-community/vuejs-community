import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@ohos-ports/unplugin-auto-expose',
  description: 'Plugins for automatic exposeInMainWorld everything you exported from preload and easily importing exposed api in renderer',
  icon: 'icon:dark-unplugin',
  category: 'plugin',
  types: [
    'unplugin',
  ],
  tags: [
    'unplugin',
    'vite',
    'webpack',
    'rollup',
    'auto-expose',
    'electron',
  ],
  links: {
    github: 'https://github.com/ohos-ports/ohos-ports',
    npm: 'https://www.npmjs.com/package/@ohos-ports/unplugin-auto-expose',
    website: 'https://github.com/ohos-ports/ohos-ports#readme',
  },
  source: {
    github: 'ohos-ports/ohos-ports',
    npm: '@ohos-ports/unplugin-auto-expose',
  },
})

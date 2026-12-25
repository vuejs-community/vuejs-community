import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@guodun/plugins',
  description: '国盾公共工程插件集合，提供可在生产控制台查看构建时间的 Vite 插件',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'guodun',
    'vite-plugin',
    'build-time',
    'plugins',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/@guodun/plugins',
  },
  source: {
    npm: '@guodun/plugins',
  },
})

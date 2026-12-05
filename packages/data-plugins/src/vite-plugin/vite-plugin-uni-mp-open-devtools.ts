import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-uni-mp-open-devtools',
  description: 'Vite 插件：uni-app 小程序 dev/build 后自动写入 projectname 并联动打开对应厂商的开发者工具（目前支持微信，其他平台待适配）',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'uni-app',
    'wechat',
    'miniprogram',
    '微信开发者工具',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/vite-plugin-uni-mp-open-devtools',
  },
  source: {
    npm: 'vite-plugin-uni-mp-open-devtools',
  },
})

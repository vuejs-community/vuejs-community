import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@vt-jessibuca/vite-plugin',
  description: 'Vite 构建插件：自动拷贝 Jessibuca 引擎 js/wasm 资源并注入 HTML 脚本',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'jessibuca',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/@vt-jessibuca/vite-plugin',
    website: 'https://github.com/cnqiuxue',
  },
  source: {
    npm: '@vt-jessibuca/vite-plugin',
  },
})

import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@fetch-tools/fetchproxy-plugin-vite',
  description: 'FetchTools Vite 插件：dev 模式自动注入 Web SDK 并打开悬浮球，生产构建零残留',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'fetch-tools',
    'fetchproxy',
    '抓包',
    'vite',
    'vite-plugin',
    'vitejs',
    'debug',
  ],
  links: {
    github: 'https://github.com/gagaprince/fetchproxy',
    npm: 'https://www.npmjs.com/package/@fetch-tools/fetchproxy-plugin-vite',
    website: 'https://github.com/gagaprince/fetchproxy#readme',
  },
  source: {
    github: 'gagaprince/fetchproxy',
    npm: '@fetch-tools/fetchproxy-plugin-vite',
  },
})

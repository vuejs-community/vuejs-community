import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-web-tracing',
  description: '为前端项目接入 web-tracing 监控的 Vite 插件：只需 appid + 上报地址，自动采集页面、接口、异常、性能，并提供钩子、本地化、批量错误、抽样、过滤等省带宽能力',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'vite-plugin-web-tracing',
    'web-tracing',
    'monitoring',
    '埋点',
    '前端监控',
    '性能监控',
    '异常监控',
  ],
  links: {
    github: 'https://github.com/xkloveme/vite-plugin-web-tracing',
    npm: 'https://www.npmjs.com/package/vite-plugin-web-tracing',
    website: 'https://github.com/xkloveme/vite-plugin-web-tracing#readme',
  },
  source: {
    github: 'xkloveme/vite-plugin-web-tracing',
    npm: 'vite-plugin-web-tracing',
  },
})

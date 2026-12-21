import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'fapi-cli',
  description: '面向前端开发的 API 全流程管理工具：Swagger/OpenAPI → Service/Mock 代码生成 + Vite dev 拦截 + 本地调试工作台',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'swagger',
    'openapi',
    'mock',
    'vite-plugin',
    'code-generation',
    'api-testing',
    'frontend',
    'devtools',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/fapi-cli',
  },
  source: {
    npm: 'fapi-cli',
  },
})

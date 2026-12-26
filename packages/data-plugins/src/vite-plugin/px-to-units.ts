import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'px-to-units',
  description: '将 CSS 中的 px 转为 vw、vh、rem 等单位，支持转换预览、批量转换、Node.js API、PostCSS 和 Vite 插件',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'css',
    'px',
    'vw',
    'vh',
    'rem',
    'cli',
    'vite-plugin',
    'postcss-plugin',
    'postcss',
  ],
  links: {
    github: 'https://github.com/liuguowei4/px-to-units',
    npm: 'https://www.npmjs.com/package/px-to-units',
    website: 'https://liuguowei4.github.io/px-to-units/',
  },
  source: {
    github: 'liuguowei4/px-to-units',
    npm: 'px-to-units',
  },
})

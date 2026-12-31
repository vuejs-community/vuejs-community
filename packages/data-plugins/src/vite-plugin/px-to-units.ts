import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'px-to-units',
  description: '按 CSS 属性和选择器将 px 混合转成 vw、vh、rem 等单位。CLI、Node.js、PostCSS 和 Vite 共用项目配置',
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

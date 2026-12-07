import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'plugin-og',
  description: 'ViteAuto 生态 · Vite 构建期自动为静态站点生成 Open Graph 分享卡片图片（satori + resvg，纯 Node，无无头浏览器）',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'viteauto',
    'og-image',
    'open-graph',
    'satori',
    'social-card',
  ],
  links: {
    github: 'https://github.com/viteauto/viteauto-plugin-og',
    npm: 'https://www.npmjs.com/package/plugin-og',
    website: 'https://github.com/viteauto/viteauto-plugin-og#readme',
  },
  source: {
    github: 'viteauto/viteauto-plugin-og',
    npm: 'plugin-og',
  },
})

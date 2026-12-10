import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@viteauto/plugin-seo',
  description: 'ViteAuto 生态 · Vite 构建期自动生成 sitemap.xml、robots.txt，并注入 description / robots / keywords 等 SEO meta',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'viteauto',
    'seo',
    'sitemap',
    'robots-txt',
    'meta-tags',
  ],
  links: {
    github: 'https://github.com/viteauto/viteauto-plugin-seo',
    npm: 'https://www.npmjs.com/package/@viteauto/plugin-seo',
    website: 'https://github.com/viteauto/viteauto-plugin-seo#readme',
  },
  source: {
    github: 'viteauto/viteauto-plugin-seo',
    npm: '@viteauto/plugin-seo',
  },
})

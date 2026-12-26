import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-whystate',
  description: 'See exactly which React condition disabled a control. A dev-only Vite inspector for humans and coding agents.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'react',
    'debugging',
    'devtools',
    'ai-coding',
    'react-hooks',
    'jsx',
    'developer-tools',
  ],
  links: {
    github: 'https://github.com/jsdayuan/whystate',
    npm: 'https://www.npmjs.com/package/vite-plugin-whystate',
    website: 'https://jsdayuan.github.io/whystate/',
  },
  source: {
    github: 'jsdayuan/whystate',
    npm: 'vite-plugin-whystate',
  },
})

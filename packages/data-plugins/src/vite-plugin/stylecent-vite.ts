import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@stylecent/vite',
  description: 'Vite plugin for Stylecent',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'css-framework',
    'stylecent',
    'typescript',
    'vite',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/stylecent/stylecentcss',
    npm: 'https://www.npmjs.com/package/@stylecent/vite',
    website: 'https://stylecentcss.com',
  },
  source: {
    github: 'stylecent/stylecentcss',
    npm: '@stylecent/vite',
  },
})

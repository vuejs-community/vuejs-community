import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-automatio',
  description: 'Vite plugin for Automatio: import the Markdown of a web page at build time',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'rolldown-plugin',
    'vite',
    'automatio',
    'markdown',
  ],
  links: {
    github: 'https://github.com/automatio-co/automatio-frameworks',
    npm: 'https://www.npmjs.com/package/vite-plugin-automatio',
    website: 'https://automatio.ai',
  },
  source: {
    github: 'automatio-co/automatio-frameworks',
    npm: 'vite-plugin-automatio',
  },
})

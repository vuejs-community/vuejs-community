import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-vue-static',
  description: 'Vite 8 plugin for Vue Static Template: zero-VDOM multi-page SSG, nested layouts, Lightning CSS minification, and readable static HTML/JS output.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'vue',
    'vue3',
    'ssg',
    'static',
    'unocss',
    'mpa',
  ],
  links: {
    github: 'https://github.com/bosens-China/Vue-static-template',
    npm: 'https://www.npmjs.com/package/vite-plugin-vue-static',
    website: 'https://bosens-china.github.io/Vue-static-template/',
  },
  source: {
    github: 'bosens-China/Vue-static-template',
    npm: 'vite-plugin-vue-static',
  },
})

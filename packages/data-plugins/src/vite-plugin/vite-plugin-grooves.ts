import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-grooves',
  description: 'Write Vue and React screens, or any browser module, in Groovy: a Vite plugin for the GroovES transpiler',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'rollup-plugin',
    'groovy',
    'grooves',
    'transpiler',
    'vue',
    'react',
  ],
  links: {
    github: 'https://github.com/i3soft/GroovES',
    npm: 'https://www.npmjs.com/package/vite-plugin-grooves',
    website: 'https://grooves.dymi.co',
  },
  source: {
    github: 'i3soft/GroovES',
    npm: 'vite-plugin-grooves',
  },
})

import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-ossify',
  description: 'Compile Vue 3 loading skeletons from SFC templates with Vite.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vue',
    'vue3',
    'vite',
    'vite-plugin',
    'skeleton',
    'loading',
    'ssr',
    'tanstack-query',
  ],
  links: {
    github: 'https://github.com/QahNaaRlN/ossify',
    npm: 'https://www.npmjs.com/package/vite-plugin-ossify',
    website: 'https://github.com/QahNaaRlN/ossify#readme',
  },
  source: {
    github: 'QahNaaRlN/ossify',
    npm: 'vite-plugin-ossify',
  },
})

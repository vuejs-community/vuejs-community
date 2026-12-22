import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'sidepages',
  description: 'Add static pages to your React or Vue SPA in one Vite build. Keep your router. Zero application JS on static pages by default, with opt-in page hydration.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'ssg',
    'spa',
    'react',
    'vue',
    'static-site-generator',
    'static-html',
    'hybrid-rendering',
    'selective-hydration',
    'zero-js',
  ],
  links: {
    github: 'https://github.com/jayzoou/sidepages',
    npm: 'https://www.npmjs.com/package/sidepages',
    website: 'https://jayzoou.github.io/sidepages/',
  },
  source: {
    github: 'jayzoou/sidepages',
    npm: 'sidepages',
  },
})

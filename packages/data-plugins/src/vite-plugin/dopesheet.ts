import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'dopesheet',
  description: 'A visual timeline editor for GSAP: tune animations in your running page, and it writes the changes back into your code.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'gsap',
    'animation',
    'timeline',
    'editor',
    'vite-plugin',
    'webpack-plugin',
    'nextjs',
    'devtools',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/dopesheet',
  },
  source: {
    npm: 'dopesheet',
  },
})

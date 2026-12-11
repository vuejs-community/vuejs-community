import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-split-profiler',
  description: 'Profile-guided code-splitting advice for Vite: finds code in your initial chunks that real sessions never use, and lazy chunks that load on every visit.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'code-splitting',
    'lazy-loading',
    'bundle-size',
    'performance',
    'profile-guided',
  ],
  links: {
    github: 'https://github.com/abdelfatah-ashour/vite-plugin-split-profiler',
    npm: 'https://www.npmjs.com/package/vite-plugin-split-profiler',
    website: 'https://github.com/abdelfatah-ashour/vite-plugin-split-profiler#readme',
  },
  source: {
    github: 'abdelfatah-ashour/vite-plugin-split-profiler',
    npm: 'vite-plugin-split-profiler',
  },
})

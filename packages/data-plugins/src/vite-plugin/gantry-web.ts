import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'gantry-web',
  description: 'Frontend half of the Gantry desktop app framework: window chrome, native bridge, Tea runtime, Vite plugin',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'gantry',
    'desktop',
    'webview',
    'go',
    'react',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/BlueBeard63/Gantry',
    npm: 'https://www.npmjs.com/package/gantry-web',
    website: 'https://github.com/BlueBeard63/Gantry',
  },
  source: {
    github: 'BlueBeard63/Gantry',
    npm: 'gantry-web',
  },
  stats: {
    stars: 0,
    downloads: {
      monthly: 35,
      weekly: 4,
    },
  },
})

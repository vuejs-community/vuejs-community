import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@react-live-view/vite',
  description: 'Vite development-server integration for React Live View applications.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'react',
    'liveview',
    'vite',
    'server-driven-ui',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/weelink/react-live-view',
    npm: 'https://www.npmjs.com/package/@react-live-view/vite',
    website: 'https://github.com/weelink/react-live-view#readme',
  },
  source: {
    github: 'weelink/react-live-view',
    npm: '@react-live-view/vite',
  },
})

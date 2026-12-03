import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-pocketrepro',
  description: 'Report mobile web bugs from a real phone and save reproducible Markdown and JSON reports on your PC.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'mobile',
    'mobile-debugging',
    'bug-reporting',
    'qrcode',
    'qa',
    'developer-tools',
  ],
  links: {
    github: 'https://github.com/Jesus-engineer/PocketRepro',
    npm: 'https://www.npmjs.com/package/vite-plugin-pocketrepro',
    website: 'https://github.com/Jesus-engineer/PocketRepro#readme',
  },
  source: {
    github: 'Jesus-engineer/PocketRepro',
    npm: 'vite-plugin-pocketrepro',
  },
})

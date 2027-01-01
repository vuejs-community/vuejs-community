import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@sylvieisnton/rin',
  description: 'run and manage rin relays from Node.js',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'rin',
    'relay',
    'tunnel',
    'vpn',
    'proxy',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/sylvieisnton/rin-sdk',
    npm: 'https://www.npmjs.com/package/@sylvieisnton/rin',
    website: 'https://github.com/sylvieisnton/rin-sdk#readme',
  },
  source: {
    github: 'sylvieisnton/rin-sdk',
    npm: '@sylvieisnton/rin',
  },
})

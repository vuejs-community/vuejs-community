import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@veriforms/webapp-vite',
  description: 'The Vite plugin for VeriForms web apps built in code: one entry per page, HTML shells the gateway serves, React from the platform, readable output, and the checks the server would refuse anyway — at build time.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'veriforms',
    'web app',
    'vite',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/In-Data-Veritas-GmbH/VeriForms',
    npm: 'https://www.npmjs.com/package/@veriforms/webapp-vite',
    website: 'https://www.veriforms.net',
  },
  source: {
    github: 'In-Data-Veritas-GmbH/VeriForms',
    npm: '@veriforms/webapp-vite',
  },
})

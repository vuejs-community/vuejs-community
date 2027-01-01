import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@gen20/solipc',
  description: 'GEN20 SOLIPC — internal UDS communication client (CALL/RESPONSE/PUBLISH/SUBSCRIBE/STREAM, fetch-compatible) and Vite plugin for every Moon Node.js runtime',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'gen20',
    'solipc',
    'uds',
    'unix-socket',
    'vite-plugin',
    'ipc',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/@gen20/solipc',
  },
  source: {
    npm: '@gen20/solipc',
  },
})

import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@aiquants/platform-react-router',
  description: 'The Node.js process that serves a React Router server build through Express (./server): a cluster whose workers start listening together, startup checks before a worker serves, exit codes a supervisor can act on, graceful shutdown, and an application with',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'react-router',
    'express',
    'cluster',
    'graceful-shutdown',
    'ssr',
    'vite-plugin',
    'service-worker',
    'esbuild',
    'typescript',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/@aiquants/platform-react-router',
  },
  source: {
    npm: '@aiquants/platform-react-router',
  },
})

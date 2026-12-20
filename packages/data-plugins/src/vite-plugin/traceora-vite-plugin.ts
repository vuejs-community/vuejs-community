import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@traceora/vite-plugin',
  description: 'Vite plugin for React component lifecycle tracing and opening error locations in your editor during development.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'traceora',
    'debugging',
    'devtools',
    'tracing',
    'vite',
    'vite-plugin',
    'react',
    'babel',
    'typescript',
    'jsx',
    'tsx',
    'open-in-editor',
  ],
  links: {
    github: 'https://github.com/zuhaib-dev/traceora',
    npm: 'https://www.npmjs.com/package/@traceora/vite-plugin',
    website: 'https://traceora-web.vercel.app/docs/vite-plugin',
  },
  source: {
    github: 'zuhaib-dev/traceora',
    npm: '@traceora/vite-plugin',
  },
})

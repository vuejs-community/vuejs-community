import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@pixpilot/source-inspector',
  description: 'Click an element in the running app to open its JSX source in your editor. For Vite and Next.js.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'nextjs',
    'turbopack',
    'react',
    'jsx',
    'source-inspector',
    'click-to-source',
    'devtools',
  ],
  links: {
    github: 'https://github.com/pixpilot/vite-tools',
    npm: 'https://www.npmjs.com/package/@pixpilot/source-inspector',
    website: 'https://github.com/pixpilot/vite-tools/tree/main/packages/source-inspector#readme',
  },
  source: {
    github: 'pixpilot/vite-tools',
    npm: '@pixpilot/source-inspector',
  },
})

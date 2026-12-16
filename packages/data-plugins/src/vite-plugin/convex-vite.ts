import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'convex-vite',
  description: 'Vite plugin that runs a local Convex backend with the dev server',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'convex',
    'vite',
    'vite-plugin',
    'local-development',
    'dev-server',
  ],
  links: {
    github: 'https://github.com/stickerdaniel/convex-vite',
    npm: 'https://www.npmjs.com/package/convex-vite',
    website: 'https://github.com/stickerdaniel/convex-vite#readme',
  },
  source: {
    github: 'stickerdaniel/convex-vite',
    npm: 'convex-vite',
  },
})

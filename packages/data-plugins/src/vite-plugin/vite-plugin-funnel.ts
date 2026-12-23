import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-funnel',
  description: 'Expose your Vite dev server publicly via Tailscale Funnel',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'tailscale',
    'funnel',
  ],
  links: {
    github: 'https://github.com/jeffgca/vite-plugin-funnel',
    npm: 'https://www.npmjs.com/package/vite-plugin-funnel',
    website: 'https://github.com/jeffgca/vite-plugin-funnel#readme',
  },
  source: {
    github: 'jeffgca/vite-plugin-funnel',
    npm: 'vite-plugin-funnel',
  },
})

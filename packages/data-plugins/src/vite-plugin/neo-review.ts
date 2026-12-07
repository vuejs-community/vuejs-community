import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'neo-review',
  description: 'Neo Review for React prototypes: pinned comments on your Netlify link, a ready-to-paste prompt for your editor. One line in vite.config.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'feedback',
    'prototype',
    'netlify',
    'comments',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/neo-review',
  },
  source: {
    npm: 'neo-review',
  },
})

import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'material-symbols-baseline',
  description: 'Material Symbols corrected to align with mixed CJK/Latin text and cap height — no container discipline, no CSS compensation.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'material-symbols',
    'icon-font',
    'vite-plugin',
    'font-subsetting',
  ],
  links: {
    github: 'https://github.com/EyKettle/material-symbols-baseline',
    npm: 'https://www.npmjs.com/package/material-symbols-baseline',
    website: 'https://github.com/EyKettle/material-symbols-baseline#readme',
  },
  source: {
    github: 'EyKettle/material-symbols-baseline',
    npm: 'material-symbols-baseline',
  },
})

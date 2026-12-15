import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'rolldown-plugin-inline-functions',
  description: 'A Rolldown plugin that inlines annotated functions into the functions that forward to them.',
  icon: 'logos:rolldown-icon',
  category: 'plugin',
  types: [
    'rolldown-plugin',
  ],
  tags: [
    'inline',
    'performance',
    'rolldown',
    'rolldown-plugin',
    'specialization',
  ],
  links: {
    github: 'https://github.com/snovader/rolldown-plugin-inline-functions',
    npm: 'https://www.npmjs.com/package/rolldown-plugin-inline-functions',
    website: 'https://github.com/snovader/rolldown-plugin-inline-functions#readme',
  },
  source: {
    github: 'snovader/rolldown-plugin-inline-functions',
    npm: 'rolldown-plugin-inline-functions',
  },
})

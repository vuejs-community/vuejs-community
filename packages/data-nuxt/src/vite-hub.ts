import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-hub',
  description: 'Portable Agents, databases, storage, queues, workflows, and schedules with one API across deployment hosts.',
  icon: 'icon:vite-hub',
  category: 'nuxt',
  types: [
    'Backend & Database',
  ],
  filter: [
    '3rd-party',
  ],
  links: {
    github: 'https://github.com/vite-hub/vitehub',
    npm: 'https://npmjs.com/package/vite-hub',
    website: 'https://vitehub.dev',
  },
  source: {
    github: 'vite-hub/vitehub',
    npm: 'vite-hub',
  },
})

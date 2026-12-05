import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'nuxt-time-zone',
  description: 'The visitor\'s time zone, the same on the server and the client, with no hydration mismatches on dates.',
  icon: 'icon:nuxt-time-zone',
  category: 'nuxt',
  types: [
    'Utilities',
  ],
  filter: [
    '3rd-party',
  ],
  links: {
    github: 'https://github.com/onmax/nuxt-time-zone',
    npm: 'https://npmjs.com/package/nuxt-time-zone',
    website: 'https://github.com/onmax/nuxt-time-zone#readme',
  },
  source: {
    github: 'onmax/nuxt-time-zone',
    npm: 'nuxt-time-zone',
  },
})

import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@esdebe/fastify-rolldown-live-reload',
  description: 'Run a Fastify server in development straight from Rolldown watch mode (restart on rebuild, one SIGTERM for graceful shutdown) and reload the browser.',
  icon: 'logos:rolldown-icon',
  category: 'plugin',
  types: [
    'rolldown-plugin',
  ],
  tags: [
    'dev-server',
    'fastify',
    'live-reload',
    'rolldown',
    'rolldown-plugin',
    'tsdown',
    'watch',
  ],
  links: {
    github: 'https://github.com/esdebe/fastify-rolldown-live-reload',
    npm: 'https://www.npmjs.com/package/@esdebe/fastify-rolldown-live-reload',
    website: 'https://github.com/esdebe/fastify-rolldown-live-reload#readme',
  },
  source: {
    github: 'esdebe/fastify-rolldown-live-reload',
    npm: '@esdebe/fastify-rolldown-live-reload',
  },
})

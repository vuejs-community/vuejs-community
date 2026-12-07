import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-request-logger',
  description: 'HTTP request logger for Vite 5-8+ with body printing, PII redaction, standalone middleware, and a zero-config CLI (vprl).',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'request-logger',
    'http-logger',
    'morgan',
    'vite-proxy',
    'api-logger',
    'dev-server',
    'middleware',
    'pii-redaction',
    'typescript',
    'vprl',
    'logger',
    'vite-plugin-morgan',
    'vite-logger',
    'vite-dev-logger',
    'vite-morgan',
  ],
  links: {
    github: 'https://github.com/EyalShapiro/vite-plugin-request-logger',
    npm: 'https://www.npmjs.com/package/vite-plugin-request-logger',
    website: 'https://www.npmjs.com/package/vite-plugin-request-logger',
  },
  source: {
    github: 'EyalShapiro/vite-plugin-request-logger',
    npm: 'vite-plugin-request-logger',
  },
  stats: {
    stars: 1,
    downloads: {
      monthly: 358,
      weekly: 184,
    },
  },
})

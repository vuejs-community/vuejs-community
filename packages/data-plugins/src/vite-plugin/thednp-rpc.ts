import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@thednp/rpc',
  description: '⚡ A Vite plugin for creating server functions with automatic Remote Procedure Calls (RPC)',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'express',
    'fastify',
    'h3',
    'hono',
    'koa',
    'rpc',
    'standard-schema',
    'validation',
    'vite',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/thednp/rpc',
    npm: 'https://www.npmjs.com/package/@thednp/rpc',
    website: 'https://thednp-rpc.netlify.app/',
  },
  source: {
    github: 'thednp/rpc',
    npm: '@thednp/rpc',
  },
  stats: {
    stars: 0,
    downloads: {
      monthly: 596,
      weekly: 12,
    },
  },
})

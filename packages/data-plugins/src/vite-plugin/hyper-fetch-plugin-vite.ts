import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@hyper-fetch/plugin-vite',
  description: 'Vite plugin for HyperFetch: generates typed SDKs from OpenAPI schemas when Vite starts and whenever a schema changes',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'openapi',
    'swagger',
    'codegen',
    'sdk',
    'hyperfetch',
  ],
  links: {
    github: 'https://github.com/BetterTyped/hyper-fetch',
    npm: 'https://www.npmjs.com/package/@hyper-fetch/plugin-vite',
    website: 'https://hyperfetch.bettertyped.com/docs/cli/vite-plugin/',
  },
  source: {
    github: 'BetterTyped/hyper-fetch',
    npm: '@hyper-fetch/plugin-vite',
  },
})

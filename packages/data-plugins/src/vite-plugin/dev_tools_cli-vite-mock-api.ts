import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@dev_tools_cli/vite-mock-api',
  description: 'Lightweight zero-dependency Vite plugin that serves OpenAPI mocks with declarative auth, JWT tokens, HttpOnly cookies, in-memory CRUD, errors, headers, and scenarios directly from Vite\'s HTTP server',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'mock',
    'mock-api',
    'openapi',
    'swagger',
    'http-only',
    'jwt',
    'cookies',
    'devtools',
  ],
  links: {
    github: 'https://github.com/DevToolsCli/vite-mock-api',
    npm: 'https://www.npmjs.com/package/@dev_tools_cli/vite-mock-api',
    website: 'https://github.com/DevToolsCli/vite-mock-api#readme',
  },
  source: {
    github: 'DevToolsCli/vite-mock-api',
    npm: '@dev_tools_cli/vite-mock-api',
  },
})

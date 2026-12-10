import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@dev_tools_cli/auto-openapi',
  description: 'Automatic OpenAPI fetcher, merger, Orval fetch client generator into node_modules/@api, and Vite plugin/config injector',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'openapi',
    'orval',
    'vite',
    'vite-plugin',
    'codegen',
    'api-client',
    'fetch',
    'typescript',
    'devtools',
  ],
  links: {
    github: 'https://github.com/DevToolsCli/auto-openapi',
    npm: 'https://www.npmjs.com/package/@dev_tools_cli/auto-openapi',
    website: 'https://github.com/DevToolsCli/auto-openapi#readme',
  },
  source: {
    github: 'DevToolsCli/auto-openapi',
    npm: '@dev_tools_cli/auto-openapi',
  },
})

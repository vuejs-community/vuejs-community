import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@dev_tools_cli/demo-api-vite',
  description: 'Lightweight zero-dependency Vite plugin that connects --mode demo (dev & preview) to a wake-on-request ApiHub server via HTTP fetch, configurable metadata headers, and automatic 10s ping wakeup',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'proxy',
    'demo',
    'apihub',
    'wake-on-request',
    'tailscale',
    'devtools',
  ],
  links: {
    github: 'https://github.com/DevToolsCli/demo-api-vite',
    npm: 'https://www.npmjs.com/package/@dev_tools_cli/demo-api-vite',
    website: 'https://github.com/DevToolsCli/demo-api-vite#readme',
  },
  source: {
    github: 'DevToolsCli/demo-api-vite',
    npm: '@dev_tools_cli/demo-api-vite',
  },
})

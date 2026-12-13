import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@ahtmljs/vite',
  description: 'Vite plugin for AHTML. Wires the AHTML route handler into any Vite-based app (SvelteKit, SolidStart, Astro, vanilla Vite) so your existing site emits MCP, OpenAPI, JSON-LD, llms.txt, and a token-optimal agent snapshot.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'ahtml',
    'vite',
    'plugin',
    'agent',
    'agent-web',
    'ai',
    'llm',
    'mcp',
    'model-context-protocol',
    'llms-txt',
    'openapi',
    'json-ld',
    'semantic-web',
    'sveltekit',
    'solidstart',
    'astro',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/DibbayajyotiRoy/AHTML',
    npm: 'https://www.npmjs.com/package/@ahtmljs/vite',
    website: 'https://ahtml.dibbayajyoti.com/?utm_source=npm&utm_medium=package&utm_campaign=vite',
  },
  source: {
    github: 'DibbayajyotiRoy/AHTML',
    npm: '@ahtmljs/vite',
  },
})

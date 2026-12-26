import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@front-door/sveltekit',
  description: 'SvelteKit adapter: a Vite plugin that compiles routes, Svelte 5 components and form actions into WebMCP tools, and a provider component to register them.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'webmcp',
    'ai-agents',
    'mcp',
    'agent-ready',
    'ai-catalog',
    'svelte',
    'sveltekit',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/front-door-dev/frontdoor',
    npm: 'https://www.npmjs.com/package/@front-door/sveltekit',
    website: 'https://github.com/front-door-dev/frontdoor#readme',
  },
  source: {
    github: 'front-door-dev/frontdoor',
    npm: '@front-door/sveltekit',
  },
})

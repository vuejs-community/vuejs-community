import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'bloodstream',
  description: 'HTML to Markdown in one pass, for language models: a WASM module without dependencies, a command line program, a crawler, and adapters for Vite and web servers',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'html',
    'markdown',
    'html-to-markdown',
    'llm',
    'llms-txt',
    'wasm',
    'streaming',
    'crawler',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/codeatspeed/bloodstream',
    npm: 'https://www.npmjs.com/package/bloodstream',
    website: 'https://codeatspeed.github.io/bloodstream/',
  },
  source: {
    github: 'codeatspeed/bloodstream',
    npm: 'bloodstream',
  },
})

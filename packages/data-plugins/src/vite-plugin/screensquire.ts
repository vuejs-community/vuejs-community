import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'screensquire',
  description: 'An AI agent that lives in your app while you build it. Send it screenshots, clips and app state from a button on the page.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'devtools',
    'ai-agent',
    'screenshot',
    'claude-code',
    'codex',
    'agent-client-protocol',
  ],
  links: {
    github: 'https://github.com/granthulme/screensquire',
    npm: 'https://www.npmjs.com/package/screensquire',
    website: 'https://github.com/granthulme/screensquire#readme',
  },
  source: {
    github: 'granthulme/screensquire',
    npm: 'screensquire',
  },
})

import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@dev_tools_cli/vite-web-log',
  description: 'Vite plugin that forwards browser console logs, errors, and unhandled rejections directly into Vite\'s terminal output',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'console',
    'logger',
    'log',
    'browser',
    'terminal',
    'devtools',
    'hmr',
    'websocket',
  ],
  links: {
    github: 'https://github.com/DevToolsCli/viteWebLog',
    npm: 'https://www.npmjs.com/package/@dev_tools_cli/vite-web-log',
    website: 'https://github.com/DevToolsCli/viteWebLog#readme',
  },
  source: {
    github: 'DevToolsCli/viteWebLog',
    npm: '@dev_tools_cli/vite-web-log',
  },
})

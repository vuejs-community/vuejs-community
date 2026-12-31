import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@agent-hover/vite',
  description: 'Can\'t describe it? Point at it. Dev-only Vite plugin for React: click any element and Claude Code, Cursor, Codex or any MCP agent gets the exact file, line and styles. Track the task on the element, then compare, keep or undo the change.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'agent-hover',
    'vite-plugin',
    'react',
    'ai-agent',
    'mcp',
    'devtools',
  ],
  links: {
    github: 'https://github.com/amrnadh/agent-hover',
    npm: 'https://www.npmjs.com/package/@agent-hover/vite',
    website: 'https://github.com/amrnadh/agent-hover#readme',
  },
  source: {
    github: 'amrnadh/agent-hover',
    npm: '@agent-hover/vite',
  },
})

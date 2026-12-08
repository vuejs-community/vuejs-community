import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@r_masseater/node-repo',
  description: 'Effect building blocks for Node.js tools and repository automation: an Effect entry point with OTLP, Claude Code plugin helpers, readers of npm and pnpm files, GitHub Actions steps, commands, file import mapping, Rust and C# types generated from Effect Sc',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'actions',
    'claude-code',
    'effect',
    'github-actions',
    'package-json',
    'pnpm',
    'tanstack-intent',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/masseater/ecosystems',
    npm: 'https://www.npmjs.com/package/@r_masseater/node-repo',
    website: 'https://github.com/masseater/ecosystems/tree/main/libs/node-repo#readme',
  },
  source: {
    github: 'masseater/ecosystems',
    npm: '@r_masseater/node-repo',
  },
})

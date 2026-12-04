import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@r_masseater/masseater-utils',
  description: 'The small shared libraries of masseater\'s repositories as subpaths of one package: a chip row for React, Claude Code plugin helpers, Effect entry points for Node.js and GitHub Actions, file import mapping, Node package readers, OTLP assertions for Vitest ',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'actions',
    'claude-code',
    'cloudflare-workers',
    'desktop',
    'effect',
    'elysia',
    'github-actions',
    'opentelemetry',
    'otlp',
    'package-json',
    'pnpm',
    'react',
    'tanstack-intent',
    'tanstack-start',
    'tauri',
    'tracing',
    'vite-plugin',
    'vite-plus',
    'vitest-plugin',
  ],
  links: {
    github: 'https://github.com/masseater/ecosystems',
    npm: 'https://www.npmjs.com/package/@r_masseater/masseater-utils',
    website: 'https://github.com/masseater/ecosystems/tree/main/libs/masseater-utils#readme',
  },
  source: {
    github: 'masseater/ecosystems',
    npm: '@r_masseater/masseater-utils',
  },
})

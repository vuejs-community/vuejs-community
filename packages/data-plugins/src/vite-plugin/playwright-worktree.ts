import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'playwright-worktree',
  description: 'Run Playwright tests in parallel Git worktrees. Isolate ports and catch stale Vite builds, wrong servers and mixed JavaScript in CI. Zero runtime dependencies.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'playwright',
    'playwright-test',
    'git-worktree',
    'worktree',
    'worktrees',
    'vite',
    'vite-plugin',
    'vite-preview',
    'e2e',
    'end-to-end-testing',
    'test-isolation',
    'parallel',
    'parallel-testing',
    'ports',
    'webserver',
    'preview-deployments',
    'ci',
    'github-actions',
    'ai-agents',
    'typescript',
    'cli',
    'zero-dependencies',
  ],
  links: {
    github: 'https://github.com/D2ubleAA/playwright-worktree',
    npm: 'https://www.npmjs.com/package/playwright-worktree',
    website: 'https://github.com/D2ubleAA/playwright-worktree#readme',
  },
  source: {
    github: 'D2ubleAA/playwright-worktree',
    npm: 'playwright-worktree',
  },
})

import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@ohos-ports/vite-plugin-version-mark',
  description: 'A Vite/Nuxt plugin that automatically injects version information (package.json version, git commit SHA, or custom commands) into your application via console, global variables, meta tags, and static files.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'version',
    'vue',
    'nuxt',
    'react',
    'git',
    'commit',
    'log',
    'plugin',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/ohos-ports/ohos-ports',
    npm: 'https://www.npmjs.com/package/@ohos-ports/vite-plugin-version-mark',
    website: 'https://github.com/ZhongxuYang/vite-plugin-version-mark.git',
  },
  source: {
    github: 'ohos-ports/ohos-ports',
    npm: '@ohos-ports/vite-plugin-version-mark',
  },
})

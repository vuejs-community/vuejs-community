import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-git-semver',
  description: 'A Vite plugin that automatically manages package version from Git tags with semver support, providing version info injection and Git-based versioning',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'plugin',
    'vite-plugin',
    'git',
    'version',
    'semver',
    'git-describe',
    'git-tag',
    'versioning',
    'version-management',
  ],
  links: {
    github: 'https://github.com/tayne3/vite-plugin-git-semver',
    npm: 'https://www.npmjs.com/package/vite-plugin-git-semver',
    website: 'https://github.com/tayne3/vite-plugin-git-semver#readme',
  },
  source: {
    github: 'tayne3/vite-plugin-git-semver',
    npm: 'vite-plugin-git-semver',
  },
})

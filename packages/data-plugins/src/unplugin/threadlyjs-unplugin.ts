import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@threadlyjs/unplugin',
  description: 'Build Threadly workers with Vite, Rollup, Rolldown, esbuild, webpack and Rspack',
  icon: 'icon:dark-unplugin',
  category: 'plugin',
  types: [
    'unplugin',
  ],
  tags: [
    'threadly',
    'web-workers',
    'worker-threads',
    'typescript',
    'unplugin',
  ],
  links: {
    github: 'https://github.com/yaroslavlky/threadlyjs',
    npm: 'https://www.npmjs.com/package/@threadlyjs/unplugin',
    website: 'https://github.com/yaroslavlky/threadlyjs/tree/main/packages/unplugin#readme',
  },
  source: {
    github: 'yaroslavlky/threadlyjs',
    npm: '@threadlyjs/unplugin',
  },
})

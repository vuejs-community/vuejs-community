import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@hostlib/unplugin',
  description: 'Keep hostlib globals local to lazy chunks',
  icon: 'icon:dark-unplugin',
  category: 'plugin',
  types: [
    'unplugin',
  ],
  tags: [
    'hostlib',
    'unplugin',
    'vite',
    'rollup',
    'rolldown',
    'esbuild',
    'webpack',
    'rspack',
    'bun',
  ],
  links: {
    github: 'https://github.com/cueaz/hostlib',
    npm: 'https://www.npmjs.com/package/@hostlib/unplugin',
    website: 'https://github.com/cueaz/hostlib#readme',
  },
  source: {
    github: 'cueaz/hostlib',
    npm: '@hostlib/unplugin',
  },
})

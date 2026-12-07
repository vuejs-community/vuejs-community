import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'unplugin-eruda',
  description: 'Inject the eruda mobile debugger into HTML with multi-CDN fallback loading. Works with Vite and Rsbuild/Rspack via unplugin.',
  icon: 'icon:dark-unplugin',
  category: 'plugin',
  types: [
    'unplugin',
  ],
  tags: [
    'eruda',
    'mobile-debug',
    'rsbuild',
    'rspack',
    'rspack-plugin',
    'unplugin',
    'vite',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/coderwyd/unplugin-eruda',
    npm: 'https://www.npmjs.com/package/unplugin-eruda',
    website: 'https://github.com/coderwyd/unplugin-eruda',
  },
  source: {
    github: 'coderwyd/unplugin-eruda',
    npm: 'unplugin-eruda',
  },
})

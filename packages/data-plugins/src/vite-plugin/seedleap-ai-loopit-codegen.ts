import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@seedleap-ai/loopit-codegen',
  description: 'Build-time type generators for Loopit games — produces .d.ts augmentations from game_setting.json, assets_declaration.json, and source usage analysis',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'loopit',
    'codegen',
    'typescript',
    'vite-plugin',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/@seedleap-ai/loopit-codegen',
    website: 'https://www.loopit.me/',
  },
  source: {
    npm: '@seedleap-ai/loopit-codegen',
  },
})

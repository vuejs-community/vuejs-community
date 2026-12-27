import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@siberiacancode/design',
  description: 'Inspect Figma documents and export layers to HTML, React and Vue',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'figma',
    'design',
    'codegen',
    'react',
    'vue',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/siberiacancode/core',
    npm: 'https://www.npmjs.com/package/@siberiacancode/design',
    website: 'https://github.com/siberiacancode/core',
  },
  source: {
    github: 'siberiacancode/core',
    npm: '@siberiacancode/design',
  },
})

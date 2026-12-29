import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'editor-picker-plugin',
  description: 'Dev-only editor picker that wraps code-inspector-plugin and opens the chosen editor.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'webpack-plugin',
    'code-inspector',
    'launch-editor',
    'open-in-editor',
    'devtools',
  ],
  links: {
    github: 'https://github.com/NidusP/editor-picker-plugin',
    npm: 'https://www.npmjs.com/package/editor-picker-plugin',
    website: 'https://github.com/NidusP/editor-picker-plugin#readme',
  },
  source: {
    github: 'NidusP/editor-picker-plugin',
    npm: 'editor-picker-plugin',
  },
})

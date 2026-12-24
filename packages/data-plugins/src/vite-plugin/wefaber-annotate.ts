import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@wefaber/annotate',
  description: 'WeFaber annotate: Vite dev overlay to mark any UI element and export notes as Markdown or JSON, with a storage key per project and styles on the @wefaber/tokens roles.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'wefaber',
    'vite-plugin',
    'ui-feedback',
    'annotations',
    'overlay',
    'react',
    'devtools',
  ],
  links: {
    github: 'https://github.com/wefaber/kit',
    npm: 'https://www.npmjs.com/package/@wefaber/annotate',
    website: 'https://github.com/wefaber/kit#readme',
  },
  source: {
    github: 'wefaber/kit',
    npm: '@wefaber/annotate',
  },
})

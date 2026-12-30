import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@umber-style/vite-react',
  description: 'The Vite plugin of UmberStyle for React: vite build writes the static base class of each exported styled component to a CSS file, and the run time does not write it again.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'styling',
    'vite',
    'vite-plugin',
    'css',
    'static-extraction',
    'react',
    'typescript',
  ],
  links: {
    github: 'https://github.com/soroush-tech/umber-style',
    npm: 'https://www.npmjs.com/package/@umber-style/vite-react',
    website: 'https://github.com/soroush-tech/umber-style/blob/main/docs/README.md',
  },
  source: {
    github: 'soroush-tech/umber-style',
    npm: '@umber-style/vite-react',
  },
})

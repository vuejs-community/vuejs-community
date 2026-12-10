import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-subfont',
  description: 'Vite plugin that subsets the fonts your build emits to the characters, weights, optical sizes and OpenType features its HTML pages actually render, measured in Chromium.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'font',
    'harfbuzz',
    'ssg',
    'subfont',
    'subset',
    'variable-font',
    'vite',
    'vite-plugin',
    'woff2',
  ],
  links: {
    github: 'https://github.com/xlanstar/vite-plugin-subfont',
    npm: 'https://www.npmjs.com/package/vite-plugin-subfont',
    website: 'https://github.com/xlanstar/vite-plugin-subfont#readme',
  },
  source: {
    github: 'xlanstar/vite-plugin-subfont',
    npm: 'vite-plugin-subfont',
  },
})

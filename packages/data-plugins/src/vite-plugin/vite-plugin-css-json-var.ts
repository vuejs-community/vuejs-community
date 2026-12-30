import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-css-json-var',
  description: 'This is a vite plugin for make and adding css (and preprocessors) variable from json file.   This plugin depends on vite\'s [virtual module system](https://vitejs.dev/guide/api-plugin.html#virtual-modules-convention) and [css.preprocessorOptions[extension]',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'css',
    'css-variable',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/kyohei-23/vite-plugin-css-json-var',
    npm: 'https://www.npmjs.com/package/vite-plugin-css-json-var',
    website: 'https://github.com/kyohei-23/vite-plugin-css-json-var#readme',
  },
  source: {
    github: 'kyohei-23/vite-plugin-css-json-var',
    npm: 'vite-plugin-css-json-var',
  },
  stats: {
    stars: 1,
    downloads: {
      monthly: 115,
      weekly: 16,
    },
  },
})

import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'skipupdate',
  description: 'SkipUpdate web SDK: change texts, colors, sizes, images, flags and numbers from the SkipUpdate panel without an app update.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'remote-config',
    'feature-flags',
    'translations',
    'localization',
    'ota',
    'skipupdate',
    'cli',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/h-niknam/skipupdate',
    npm: 'https://www.npmjs.com/package/skipupdate',
    website: 'https://skipupdate.com',
  },
  source: {
    github: 'h-niknam/skipupdate',
    npm: 'skipupdate',
  },
})

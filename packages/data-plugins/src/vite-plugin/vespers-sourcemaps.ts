import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vespers-sourcemaps',
  description: 'Upload hidden source maps to Vespers so errors show your original files and lines.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'source-maps',
    'sourcemaps',
    'error-tracking',
    'session-replay',
    'vespers',
    'vite-plugin',
    'webpack-plugin',
  ],
  links: {
    npm: 'https://www.npmjs.com/package/vespers-sourcemaps',
    website: 'https://tryvespers.tech',
  },
  source: {
    npm: 'vespers-sourcemaps',
  },
})

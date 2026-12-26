import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@purejsimage/vite',
  description: 'Compress emitted JPEG assets to a byte limit in Vite production builds',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'purejsimage',
    'vite',
    'vite-plugin',
    'vite-plugin-image',
    'image-optimization',
    'image-compression',
    'jpeg',
    'jpg',
    'jpeg-compression',
    'asset-optimization',
    'performance-budget',
  ],
  links: {
    github: 'https://github.com/PureJsImage/PureJsImage',
    npm: 'https://www.npmjs.com/package/@purejsimage/vite',
    website: 'https://purejsimage.com/integrations/vite/',
  },
  source: {
    github: 'PureJsImage/PureJsImage',
    npm: '@purejsimage/vite',
  },
})

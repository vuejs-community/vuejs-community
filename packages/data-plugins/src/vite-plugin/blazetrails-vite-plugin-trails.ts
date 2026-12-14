import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@blazetrails/vite-plugin-trails',
  description: 'Vite plugin that hosts a Trails application: the autoload import graph and the Rack app as dev-server middleware',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/blazetrailsdev/trails',
    npm: 'https://www.npmjs.com/package/@blazetrails/vite-plugin-trails',
    website: 'https://github.com/blazetrailsdev/trails/tree/main/packages/vite-plugin-trails#readme',
  },
  source: {
    github: 'blazetrailsdev/trails',
    npm: '@blazetrails/vite-plugin-trails',
  },
})

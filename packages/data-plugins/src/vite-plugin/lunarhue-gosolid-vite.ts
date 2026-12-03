import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@lunarhue/gosolid-vite',
  description: 'The Vite plugin that builds GoSolid apps: file routes, routes.json and route types.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite',
    'vite-plugin',
    'solid',
    'solid-js',
    'router',
    'go',
  ],
  links: {
    github: 'https://github.com/LunarHUE/gosolid',
    npm: 'https://www.npmjs.com/package/@lunarhue/gosolid-vite',
    website: 'https://github.com/LunarHUE/gosolid#readme',
  },
  source: {
    github: 'LunarHUE/gosolid',
    npm: '@lunarhue/gosolid-vite',
  },
})

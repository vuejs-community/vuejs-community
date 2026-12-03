import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-runtime-config',
  description: 'A runtime configuration library for Vite applications that reads settings from the container\'s environment, so one build runs anywhere.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'typescript',
    'vite',
    'vite-plugin',
    'runtime-config',
    'environment-variables',
    'docker',
    'nginx',
    'single-page-application',
  ],
  links: {
    github: 'https://github.com/andrewdyer/vite-runtime-config',
    npm: 'https://www.npmjs.com/package/vite-runtime-config',
    website: 'https://github.com/andrewdyer/vite-runtime-config#readme',
  },
  source: {
    github: 'andrewdyer/vite-runtime-config',
    npm: 'vite-runtime-config',
  },
})

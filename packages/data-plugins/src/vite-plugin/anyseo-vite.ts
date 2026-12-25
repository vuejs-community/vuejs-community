import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@anyseo/vite',
  description: 'Vite plugin that gives each page of a single-page app its own HTML and head, plus sitemap.xml and robots.txt.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'seo',
    'typesafe',
    'typescript',
    'sitemap',
    'canonical',
    'hreflang',
    'json-ld',
    'structured-data',
    'open-graph',
    'meta-tags',
    'vite',
    'vite-plugin',
    'spa',
    'prerender',
  ],
  links: {
    github: 'https://github.com/damianricobelli/anyseo',
    npm: 'https://www.npmjs.com/package/@anyseo/vite',
    website: 'https://anyseo.vercel.app/docs/v0/vue/',
  },
  source: {
    github: 'damianricobelli/anyseo',
    npm: '@anyseo/vite',
  },
})

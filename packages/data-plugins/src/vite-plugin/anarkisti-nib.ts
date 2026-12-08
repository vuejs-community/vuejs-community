import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@anarkisti/nib',
  description: 'nib, the SVG path editor, on a folder of SVGs: a Vite plugin and a `nib` command serving the editor, with an MCP server for drawing alongside a model.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'svg',
    'vector',
    'editor',
    'vite-plugin',
    'mcp',
    'model-context-protocol',
  ],
  links: {
    github: 'https://github.com/eetu/nib',
    npm: 'https://www.npmjs.com/package/@anarkisti/nib',
    website: 'https://github.com/eetu/nib#readme',
  },
  source: {
    github: 'eetu/nib',
    npm: '@anarkisti/nib',
  },
})

import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'json-schema-to-typescript',
  description: 'Turn JSON Schema and OpenAPI into TypeScript types, and into validators that check data at run time',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'json-schema',
    'jsonschema',
    'typescript',
    'types',
    'codegen',
    'openapi',
    'validator',
    'validation',
    'standard-schema',
    'vite-plugin',
  ],
  links: {
    github: 'https://github.com/bcherny/json-schema-to-typescript',
    npm: 'https://www.npmjs.com/package/json-schema-to-typescript',
    website: 'https://bcherny.github.io/json-schema-to-typescript/',
  },
  source: {
    github: 'bcherny/json-schema-to-typescript',
    npm: 'json-schema-to-typescript',
  },
})

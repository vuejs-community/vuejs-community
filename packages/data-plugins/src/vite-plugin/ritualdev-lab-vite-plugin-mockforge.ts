import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: '@ritualdev-lab/vite-plugin-mockforge',
  description: 'Vite & Vitest plugin powered by @ritualdev-lab/mockforge for zero-Docker relational mock databases, fixture seeding, and dev REST APIs from SQL/Prisma schemas.',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'vitest',
    'mockforge',
    'mock-database',
    'prisma',
    'sql',
    'fixtures',
    'testing',
    'relational-data',
    'in-memory-db',
  ],
  links: {
    github: 'https://github.com/RitualDev-Lab/vite-plugin-mockforge',
    npm: 'https://www.npmjs.com/package/@ritualdev-lab/vite-plugin-mockforge',
    website: 'https://github.com/RitualDev-Lab/vite-plugin-mockforge#readme',
  },
  source: {
    github: 'RitualDev-Lab/vite-plugin-mockforge',
    npm: '@ritualdev-lab/vite-plugin-mockforge',
  },
})

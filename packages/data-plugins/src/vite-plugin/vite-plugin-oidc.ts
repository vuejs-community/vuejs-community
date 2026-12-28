import { defineProjectMeta } from '@vuejs-community/schema'

export default defineProjectMeta({
  name: 'vite-plugin-oidc',
  description: 'Mock OpenID Connect (OIDC) server for Vite: develop sign-in without Keycloak or another identity provider',
  icon: 'logos:vite-icon',
  category: 'plugin',
  types: [
    'vite-plugin',
  ],
  tags: [
    'vite-plugin',
    'vite',
    'plugin',
    'oidc',
    'openid-connect',
    'keycloak',
    'mock',
    'oauth2',
    'development',
  ],
  links: {
    github: 'https://github.com/kouki-miura2/vite-plugin-oidc',
    npm: 'https://www.npmjs.com/package/vite-plugin-oidc',
    website: 'https://github.com/kouki-miura2/vite-plugin-oidc#readme',
  },
  source: {
    github: 'kouki-miura2/vite-plugin-oidc',
    npm: 'vite-plugin-oidc',
  },
  stats: {
    stars: 0,
    downloads: {
      monthly: 72,
      weekly: 3,
    },
  },
})

module.exports = ({ env }) => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337), // Use env PORT with fallback
  frontendUrl: env('FRONTEND_URL', 'https://dundaloo.unplexi.com/reset-password'), // Your frontend URL
  app: {
    keys: env.array('APP_KEYS'),
  },
  webhooks: {
    populateRelations: env.bool('WEBHOOKS_POPULATE_RELATIONS', false),
  },
});
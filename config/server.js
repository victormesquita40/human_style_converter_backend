module.exports = ({ env }) => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  // This line is CRITICAL. It tells Strapi to use the Render URL:
  url: env('URL', 'http://0.0.0.0:1337'), 
  frontendUrl: env('FRONTEND_URL', 'https://dundaloo.unplexi.com/reset-password'),
  app: {
    keys: env.array('APP_KEYS'),
  },
  webhooks: {
    populateRelations: env.bool('WEBHOOKS_POPULATE_RELATIONS', false),
  },
});
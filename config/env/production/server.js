module.exports = ({ env }) => ({
  url: env('URL', 'https://unplexi-strapi-backend.onrender.com'),
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 10000),
  frontendUrl: env('FRONTEND_URL', 'https://dundaloo.unplexi.com'),  // Fixed: Base domain only
  app: {
    keys: env.array('APP_KEYS'),
  },
  logger: {
    level: 'debug',
  },
});
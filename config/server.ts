// path: ./config/server.ts
module.exports = ({ env }) => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  url: env('STRAPI_ADMIN_BACKEND_URL'), // public HTTPS URL for the app
  proxy: true, // IMPORTANT: trust proxy (so X-Forwarded-Proto is respected)
  app: {
    keys: env.array('APP_KEYS'),
  },
});

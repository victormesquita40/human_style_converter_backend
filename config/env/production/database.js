// path: config/env/production/database.js

const { parse } = require("pg-connection-string");

module.exports = ({ env }) => {
  // Access the DATABASE_URL safely using the 'env' helper INSIDE the function
  const config = parse(env("DATABASE_URL"));

  return {
    connection: {
      client: 'postgres',
      connection: {
        host: config.host,
        port: config.port,
        database: config.database,
        user: config.user,
        password: config.password,
        ssl: {
          rejectUnauthorized: false, // Required for Render to connect to Neon
        },
      },
      debug: false,
    },
  };
};
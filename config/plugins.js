module.exports = ({ env }) => {
  console.log('DEBUG: Loading plugins.js at:', new Date().toISOString());
  console.log('DEBUG: Available env vars:', Object.keys(env).filter(key => key.includes('BREVO') || key.includes('SENDGRID')).join(', '));
  return {
    upload: {
      config: {
        provider: 'cloudinary',
        providerOptions: {
          cloud_name: env('CLOUDINARY_NAME'),
          api_key: env('CLOUDINARY_KEY'),
          api_secret: env('CLOUDINARY_SECRET'),
        },
        actionOptions: {
          upload: {},
          delete: {},
        },
      },
    },
    'users-permissions': {
      config: {
        jwt: {
          expiresIn: '7d',
        },
        resetPassword: {
          url: env('FRONTEND_URL', 'https://dundaloo.unplexi.com/reset-password'),
        },
      },
    },
    email: {
      config: {
        provider: 'nodemailer',
        providerOptions: {
          host: env('BREVO_SMTP_HOST', 'smtp-relay.brevo.com'),
          port: env('BREVO_SMTP_PORT', 587),
          auth: {
            user: env('BREVO_SMTP_USER', 'missing_brevo_user'),
            pass: env('BREVO_SMTP_PASS', 'missing_brevo_pass'),
          },
          secure: false,
          requireTLS: true,
          debug: true,
          logger: true,
        },
        settings: {
          defaultFrom: env('BREVO_FROM_EMAIL', 'Unplex <victormesquita302@gmail.com>'),
          defaultReplyTo: env('BREVO_REPLY_TO_EMAIL', 'Unplex <victormesquita302@gmail.com>'),
        },
      },
      initialize() {
        console.log('DEBUG: Initializing email provider:', this.config.provider, 'at:', new Date().toISOString());
        console.log('DEBUG: Provider options:', JSON.stringify(this.config.providerOptions, null, 2));
      },
    },
  };
};
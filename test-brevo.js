const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp-relay.brevo.com',
  port: 587,
  secure: false,
  requireTLS: true,
  auth: {
    user: '991dc5001@smtp-brevo.com',
    pass: 'xsmtpsib-2a3ecf7dca3c0bfdab749dd432f68c21b42d38f495ff2225766e74841e086892-C6bpIkSVELYTJsMd',
  },
  debug: true, // Enable debug output
  logger: true,
});

transporter.sendMail({
  from: 'Unplex <victormesquita302@gmail.com',
  to: 'victormesquita302@gmail.com',
  subject: 'Test from Brevo',
  text: 'If you receive this, SMTP works!',
}, (error, info) => {
  if (error) {
    console.error('SMTP Error:', error);
  } else {
    console.log('Email sent:', info.response);
  }
  process.exit();
});
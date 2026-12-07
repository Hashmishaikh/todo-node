import sgMail from '@sendgrid/mail';

const sendEmail = async ({ to, subject, html }) => {
  const apiKey = process.env.SENDGRID_API_KEY;
  if (!apiKey) {
    throw new Error('SENDGRID_API_KEY is not configured');
  }

  sgMail.setApiKey(apiKey);

  await sgMail.send({
    to,
    from: process.env.EMAIL_FROM,
    subject,
    html,
  });
};

export default sendEmail;

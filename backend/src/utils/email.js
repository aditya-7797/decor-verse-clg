const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: Number(process.env.SMTP_PORT) === 465, // true for 465, false for others
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Optional: verify SMTP config at startup
transporter.verify((error, success) => {
  if (error) {
    console.error('SMTP connection failed:', error);
  } else {
    console.log('SMTP server is ready to send emails');
  }
});

async function sendPasswordResetEmail({ to, resetUrl }) {
  const from = process.env.EMAIL_FROM || 'no-reply@decorverse.com';
  const subject = 'Reset your DecorVerse password';
  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:auto;padding:24px;background:#faf7f5;border:1px solid #eee;border-radius:12px;">
      <h2 style="color:#2f2a26;margin-bottom:8px;">Password reset</h2>
      <p style="color:#4a4542;">We received a request to reset your password. Click the button below to choose a new password.</p>
      <p style="margin:24px 0"><a href="${resetUrl}" style="background:#7b5e57;color:white;padding:12px 20px;border-radius:8px;text-decoration:none;display:inline-block">Reset password</a></p>
      <p style="color:#6b6561;font-size:12px;">If you didn’t request this, you can ignore this email.</p>
    </div>
  `;

  try {
    const info = await transporter.sendMail({ from, to, subject, html });
    console.log('Password reset email sent:', info.messageId);
    return info;
  } catch (err) {
    console.error('Error sending password reset email:', err);
    throw err; // rethrow so backend route can handle/log it
  }
}

module.exports = { sendPasswordResetEmail };

require('dotenv').config();

const nodemailer = require('nodemailer');

// Create transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST, // e.g., "smtp.gmail.com"
  port: Number(process.env.SMTP_PORT) || 587,
  secure: Number(process.env.SMTP_PORT) === 465, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER, // your email
    pass: process.env.SMTP_PASS, // app password
  },
});

// Verify SMTP configuration at startup
transporter.verify((error, success) => {
  if (error) {
    console.error('SMTP connection failed:', error);
  } else {
    console.log('SMTP server is ready to send emails');
  }
});

/**
 * Send password reset email
 * @param {Object} params
 * @param {string} params.to - Recipient email
 * @param {string} params.resetUrl - Password reset link
 */
async function sendPasswordResetEmail({ to, resetUrl }) {
  const from = process.env.EMAIL_FROM || 'no-reply@example.com';
  const subject = 'Reset your password';
  const html = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:auto;padding:24px;background:#faf7f5;border:1px solid #eee;border-radius:12px;">
      <h2 style="color:#2f2a26;margin-bottom:8px;">Password Reset Request</h2>
      <p style="color:#4a4542;">We received a request to reset your password. Click the button below to choose a new password:</p>
      <p style="margin:24px 0;">
        <a href="${resetUrl}" style="background:#7b5e57;color:white;padding:12px 20px;border-radius:8px;text-decoration:none;display:inline-block;">
          Reset Password
        </a>
      </p>
      <p style="color:#6b6561;font-size:12px;">If you didn’t request this, you can safely ignore this email.</p>
    </div>
  `;

  try {
    const info = await transporter.sendMail({ from, to, subject, html });
    console.log('Password reset email sent:', info.messageId);
    return info;
  } catch (err) {
    console.error('Error sending password reset email:', err);
    throw err; // propagate error for backend handling
  }
}

module.exports = { sendPasswordResetEmail };

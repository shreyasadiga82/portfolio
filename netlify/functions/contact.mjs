import nodemailer from 'nodemailer';

const DEFAULT_EMAIL = 'shreyasadiga82@gmail.com';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const JSON_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
};

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function respond(statusCode, payload) {
  return {
    statusCode,
    headers: JSON_HEADERS,
    body: JSON.stringify(payload),
  };
}

export function createContactHandler({ createTransport = nodemailer.createTransport } = {}) {
  return async (event) => {
    if (event.httpMethod !== 'POST') {
      return respond(405, { error: 'Method not allowed.' });
    }

    let body;
    try {
      body = event.body ? JSON.parse(event.body) : {};
    } catch {
      return respond(400, { error: 'Invalid JSON request body.' });
    }

    // Honeypot check: silently succeed so bots don't retry
    if (typeof body.botField === 'string' && body.botField.trim().length > 0) {
      return respond(200, { ok: true });
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (!name || !email || !message) {
      return respond(400, { error: 'Please fill out your name, email address, and message.' });
    }
    if (name.length > 120) {
      return respond(400, { error: 'Name must be 120 characters or fewer.' });
    }
    if (!EMAIL_REGEX.test(email) || email.length > 254) {
      return respond(400, { error: 'Please enter a valid email address.' });
    }
    if (message.length > 5000) {
      return respond(400, { error: 'Message must be 5000 characters or fewer.' });
    }

    const smtpUser = (process.env.SMTP_USER || DEFAULT_EMAIL).trim();
    const smtpPass = (process.env.SMTP_PASS || '').replace(/\s+/g, '');
    const toEmail = (process.env.CONTACT_TO_EMAIL || DEFAULT_EMAIL).trim();

    if (!smtpPass) {
      return respond(503, {
        error: 'Email service is not configured on the server yet (missing SMTP_PASS).',
      });
    }

    const host = process.env.SMTP_HOST || 'smtp.gmail.com';
    const port = Number(process.env.SMTP_PORT || 465);

    try {
      const transporter = createTransport({
        host,
        port,
        secure: port === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const safeName = name.replace(/[\r\n]+/g, ' ');
      const sentAt = new Date().toISOString();

      await transporter.sendMail({
        from: `"Portfolio Contact" <${smtpUser}>`,
        to: toEmail,
        replyTo: `"${safeName}" <${email}>`,
        subject: `[Portfolio] New message from ${safeName}`,
        text: [
          `New contact form submission from your portfolio`,
          ``,
          `Name: ${safeName}`,
          `Email: ${email}`,
          `Sent: ${sentAt}`,
          ``,
          `Message:`,
          message,
        ].join('\n'),
        html: `
          <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1a1a18; max-width: 600px;">
            <h2 style="margin-bottom: 12px;">New Portfolio Contact Message</h2>
            <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(safeName)}</p>
            <p style="margin: 4px 0;"><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>
            <p style="margin: 4px 0;"><strong>Sent:</strong> ${escapeHtml(sentAt)}</p>
            <hr style="margin: 16px 0; border: 0; border-top: 1px solid #d2cec6;" />
            <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(message)}</p>
          </div>
        `,
      });

      return respond(200, { ok: true });
    } catch (err) {
      console.error('[contact function] SMTP send failed:', err);
      return respond(502, {
        error: 'Unable to send email right now. Please try again or email directly.',
      });
    }
  };
}

export const handler = createContactHandler();

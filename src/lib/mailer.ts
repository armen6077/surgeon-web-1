import "server-only";
import nodemailer from "nodemailer";

/** Reads SMTP settings from server-only env vars. Returns null when incomplete. */
function getSmtpConfig() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SECURE, CONTACT_EMAIL_TO, CONTACT_EMAIL_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_EMAIL_TO) return null;
  const port = Number(SMTP_PORT ?? 465);
  return {
    host: SMTP_HOST,
    port,
    secure: SMTP_SECURE ? SMTP_SECURE === "true" : port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    to: CONTACT_EMAIL_TO,
    from: CONTACT_EMAIL_FROM || SMTP_USER,
  };
}

export function isMailerConfigured() {
  return getSmtpConfig() !== null;
}

type Mail = { subject: string; text: string; replyTo?: string };

export async function sendNotification({ subject, text, replyTo }: Mail) {
  const config = getSmtpConfig();
  if (!config) throw new Error("SMTP is not configured");
  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: config.auth,
  });
  await transporter.sendMail({
    from: config.from,
    to: config.to,
    subject,
    text,
    ...(replyTo ? { replyTo } : {}),
  });
}

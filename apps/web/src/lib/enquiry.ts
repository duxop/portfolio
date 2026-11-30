import type { Enquiry } from './enquiry-schema';

/**
 * Emails the enquiry through Resend's HTTP API (ADR 0004). Without a key it only logs in
 * development, so the form works locally, and throws in production.
 */
export async function sendEnquiry(e: Enquiry, env: NodeJS.ProcessEnv = process.env) {
  const key = env.RESEND_API_KEY;
  if (!key) {
    if (env.NODE_ENV !== 'production') {
      console.info('[enquiry] RESEND_API_KEY is not set; the email was skipped');
      return;
    }
    throw new Error('RESEND_API_KEY is not set');
  }
  const where = env.VERCEL_ENV && env.VERCEL_ENV !== 'production' ? `[${env.VERCEL_ENV}] ` : '';
  const text = [
    `Name: ${e.name}`,
    `Phone: ${e.phone ?? '-'}`,
    `Email: ${e.email ?? '-'}`,
    `Business: ${e.business ?? '-'}`,
    '',
    e.message,
  ].join('\n');

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.ENQUIRY_FROM ?? 'Website enquiries <enquiries@buildwithshivam.in>',
      to: [env.ENQUIRY_TO ?? 'hello@buildwithshivam.in'],
      reply_to: e.email,
      subject: `${where}Enquiry from ${e.name}`,
      text,
    }),
  });
  if (!res.ok) throw new Error(`Resend answered ${res.status}`);
}

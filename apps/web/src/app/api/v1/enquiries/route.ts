import { z } from 'zod';
import { sendEnquiry } from '@/lib/enquiry';
import { enquirySchema } from '@/lib/enquiry-schema';

const MAX_BYTES = 10_000;

/** The error envelope from ARCHITECTURE §4: `{ error: { code, message, details? } }`. */
function fail(status: number, code: string, message: string, details?: unknown) {
  return Response.json({ error: { code, message, details } }, { status });
}

/** One JSON line per request, and never a name, contact detail or message (NFR-6). */
function log(id: string, outcome: string, started: number, reason?: string) {
  console.log(
    JSON.stringify({ route: 'enquiries', id, outcome, ms: Date.now() - started, reason }),
  );
}

/** POST /api/v1/enquiries: validate, drop honeypot spam, email it (PRD FR-10, FR-11). */
export async function POST(req: Request) {
  const started = Date.now();
  const id = crypto.randomUUID();

  const raw = await req.text();
  if (raw.length > MAX_BYTES) {
    log(id, 'too_large', started);
    return fail(400, 'BAD_REQUEST', 'The message is too large.');
  }
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    log(id, 'bad_json', started);
    return fail(400, 'BAD_REQUEST', 'The request body is not valid JSON.');
  }

  // A filled honeypot gets the normal success answer, so the bot learns nothing (ADR 0006).
  if (body && typeof body === 'object' && 'website' in body && body.website) {
    log(id, 'honeypot', started);
    return new Response(null, { status: 202 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    log(id, 'invalid', started);
    return fail(
      422,
      'VALIDATION_ERROR',
      'Some fields need fixing.',
      z.flattenError(parsed.error).fieldErrors,
    );
  }

  try {
    await sendEnquiry(parsed.data);
  } catch (e) {
    log(id, 'send_failed', started, e instanceof Error ? e.message : 'unknown');
    return fail(502, 'UPSTREAM_FAILED', 'The message could not be sent.');
  }
  log(id, 'sent', started);
  return new Response(null, { status: 202 });
}

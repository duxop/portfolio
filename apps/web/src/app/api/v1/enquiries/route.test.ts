import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { POST } from './route';

const valid = {
  name: 'Ravi',
  phone: '+91 98765 43210',
  message: 'We bill from Excel and track payments in a notebook.',
};

function post(body: unknown) {
  return POST(
    new Request('http://localhost/api/v1/enquiries', {
      method: 'POST',
      body: typeof body === 'string' ? body : JSON.stringify(body),
    }),
  );
}

let fetchMock: ReturnType<typeof vi.fn>;
let logs: string[];

beforeEach(() => {
  vi.stubEnv('RESEND_API_KEY', 'test-key');
  fetchMock = vi.fn(async () => new Response('{}', { status: 200 }));
  vi.stubGlobal('fetch', fetchMock);
  logs = [];
  vi.spyOn(console, 'log').mockImplementation((line: string) => void logs.push(line));
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('POST /api/v1/enquiries', () => {
  it('sends a valid enquiry once, with reply-to set to the visitor', async () => {
    const res = await post({ ...valid, email: ' ravi@example.com ' });
    expect(res.status).toBe(202);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const sent = JSON.parse(fetchMock.mock.calls[0]![1].body);
    expect(sent.reply_to).toBe('ravi@example.com');
    expect(sent.subject).toBe('Enquiry from Ravi');
    expect(sent.text).toContain(valid.message);
  });

  it('rejects an invalid enquiry with field errors, even without the browser checks', async () => {
    const res = await post({ name: '', message: 'x'.repeat(2001) });
    expect(res.status).toBe(422);
    const { error } = await res.json();
    expect(error.code).toBe('VALIDATION_ERROR');
    expect(Object.keys(error.details)).toEqual(expect.arrayContaining(['name', 'message']));
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('needs a phone number or an email', async () => {
    const res = await post({ name: 'Ravi', message: 'Hello' });
    expect(res.status).toBe(422);
    expect((await res.json()).error.details.phone).toBeDefined();
  });

  it('answers 400 to malformed JSON', async () => {
    expect((await post('{oops')).status).toBe(400);
  });

  it('answers a filled honeypot with 202 and sends nothing', async () => {
    const res = await post({ ...valid, website: 'https://spam.example' });
    expect(res.status).toBe(202);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('answers 502 when the email provider fails', async () => {
    fetchMock.mockResolvedValueOnce(new Response('{}', { status: 500 }));
    expect((await post(valid)).status).toBe(502);
  });

  it('never logs the message or contact details', async () => {
    await post({ ...valid, email: 'ravi@example.com' });
    const all = logs.join('\n');
    for (const secret of ['Ravi', 'ravi@example.com', '98765', 'Excel']) {
      expect(all).not.toContain(secret);
    }
  });
});

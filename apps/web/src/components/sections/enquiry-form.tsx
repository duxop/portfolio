'use client';

import { type FormEvent, useEffect, useRef, useState } from 'react';
import { contact, emailHref, whatsappHref } from '@/content/site';

type Name = 'name' | 'phone' | 'email' | 'message' | 'business';
type Errors = Partial<Record<Name, string>>;
type State = 'idle' | 'sending' | 'sent' | 'failed';

const ORDER: Name[] = ['name', 'business', 'phone', 'email', 'message'];

/** Turns zod's field errors (one list per field) into one message per field. */
function firstOf(details: Record<string, string[] | undefined>): Errors {
  return Object.fromEntries(
    Object.entries(details).flatMap(([k, v]) => (v?.[0] ? [[k, v[0]]] : [])),
  );
}

/**
 * The enquiry form and its five states (UI_DESIGN §4.5). The browser runs the same zod schema as
 * the API, loaded on the first submit so it costs nothing up front; the API is the real check.
 */
export function EnquiryForm() {
  const [state, setState] = useState<State>('idle');
  const [errors, setErrors] = useState<Errors>({});
  const [sentTo, setSentTo] = useState('');
  const form = useRef<HTMLFormElement>(null);
  const sentHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (state === 'sent') sentHeading.current?.focus();
  }, [state]);

  const showErrors = (errs: Errors) => {
    setErrors(errs);
    const first = ORDER.find((n) => errs[n]);
    if (first) (form.current?.elements.namedItem(first) as HTMLElement | null)?.focus();
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const { enquirySchema } = await import('@/lib/enquiry-schema');
    const { z } = await import('zod');
    const check = enquirySchema.safeParse(data);
    if (!check.success) return showErrors(firstOf(z.flattenError(check.error).fieldErrors));

    setErrors({});
    setState('sending');
    try {
      const res = await fetch('/api/v1/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.status === 202) {
        setSentTo(check.data.name);
        return setState('sent');
      }
      if (res.status === 422) {
        const { error } = await res.json();
        setState('idle');
        return showErrors(firstOf(error?.details ?? {}));
      }
      setState('failed');
    } catch {
      setState('failed');
    }
  }

  if (state === 'sent') {
    return (
      <div role="status" className="flex flex-col gap-4">
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="text-link"
        >
          <path d="M20 6 9 17l-5-5" />
        </svg>
        <h3
          ref={sentHeading}
          tabIndex={-1}
          className="type-title text-[1.75rem] leading-tight outline-none"
        >
          Thanks, {sentTo}. Your message is in my inbox.
        </h3>
        <p>I’ll reply within {contact.replyTime}, by phone or email, whichever you gave.</p>
        <p className="text-[0.9375rem] text-muted">
          Need it sooner?{' '}
          <a href={whatsappHref} className="text-link underline underline-offset-4">
            Message me on WhatsApp
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div aria-live="polite">
        {state === 'failed' && (
          <div className="flex flex-col gap-3 rounded border-2 border-error p-4">
            <p className="font-semibold">That didn’t send. Your message is still below.</p>
            <p className="text-[0.9375rem] text-muted">Reach me straight away instead:</p>
            <div className="flex flex-wrap gap-3">
              <a
                href={whatsappHref}
                className="inline-flex h-11 items-center rounded bg-accent px-5 font-semibold text-on-accent"
              >
                Chat on WhatsApp
              </a>
              <a
                href={emailHref}
                className="inline-flex h-11 items-center rounded border border-field px-5 font-semibold"
              >
                Email instead
              </a>
            </div>
          </div>
        )}
      </div>
      <form
        ref={form}
        noValidate
        onSubmit={onSubmit}
        aria-labelledby="form-h"
        aria-busy={state === 'sending'}
        className="flex flex-col gap-4"
      >
        <h3 id="form-h" className="type-title text-[1.375rem]">
          Or send a message
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            name="name"
            label="Name (required)"
            error={errors.name}
            autoComplete="name"
            maxLength={100}
            required
          />
          <Field
            name="business"
            label="Business name (optional)"
            error={errors.business}
            autoComplete="organization"
            maxLength={100}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            name="phone"
            label="Phone or WhatsApp"
            type="tel"
            error={errors.phone}
            autoComplete="tel"
            maxLength={20}
            hint="phone-hint"
          />
          <Field
            name="email"
            label="Email"
            type="email"
            error={errors.email}
            autoComplete="email"
            maxLength={200}
            hint="phone-hint"
          />
        </div>
        <p id="phone-hint" className="-mt-2 text-sm text-muted">
          One of phone or email, so I can reply.
        </p>
        <Field
          name="message"
          label="How does your business run today? (required)"
          error={errors.message}
          maxLength={2000}
          required
          textarea
        />
        {/* The honeypot (ADR 0006): hidden from people and screen readers, filled only by bots. */}
        <div hidden>
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted">{contact.formNote}</p>
          <button
            type="submit"
            disabled={state === 'sending'}
            className="h-11 cursor-pointer rounded bg-accent px-6 font-semibold text-on-accent transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-70"
          >
            {state === 'sending' ? 'Sending…' : state === 'failed' ? 'Try again' : 'Send message'}
          </button>
        </div>
      </form>
    </div>
  );
}

type FieldProps = {
  name: Name;
  label: string;
  error?: string;
  hint?: string;
  type?: string;
  textarea?: boolean;
  required?: boolean;
  autoComplete?: string;
  maxLength: number;
};

function Field({ name, label, error, hint, textarea, type = 'text', ...rest }: FieldProps) {
  const id = `f-${name}`;
  const describedBy = [error && `${id}-error`, hint].filter(Boolean).join(' ') || undefined;
  const common = {
    id,
    name,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
    className: `w-full rounded border bg-background px-3 text-base text-foreground ${error ? 'border-2 border-error' : 'border-field'}`,
    ...rest,
  };
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[0.875rem] font-semibold">
        {label}
      </label>
      {textarea ? (
        <textarea rows={4} {...common} className={`${common.className} resize-y py-2.5`} />
      ) : (
        <input type={type} {...common} className={`${common.className} h-11`} />
      )}
      {error && (
        <p id={`${id}-error`} className="flex gap-1.5 text-sm text-error">
          <span aria-hidden="true">!</span> {error}
        </p>
      )}
    </div>
  );
}

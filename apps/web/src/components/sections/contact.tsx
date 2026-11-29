import Image from 'next/image';
import { contact, emailHref, site, whatsappHref } from '@/content/site';
import { EnquiryForm } from './enquiry-form';

/**
 * WhatsApp first, then the form, then email (PRD FR-9, Q2). The links work without JavaScript.
 * One container, the person on the left and the form on the right (ADR 0024). From a desktop up
 * the section and the footer fit one screen, so the heading is never cut at the page's end.
 */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-h" className="border-t border-divider">
      <div className="mx-auto flex max-w-6xl items-center px-4 py-12 md:px-8 lg:min-h-[calc(100svh-8.5rem)] lg:py-8">
        <div
          data-reveal
          className="grid w-full overflow-hidden rounded-2xl border border-divider bg-surface/55 backdrop-blur-md lg:grid-cols-[5fr_7fr]"
        >
          <div className="flex flex-col gap-6 p-6 md:p-10 lg:border-r lg:border-divider">
            <h2
              id="contact-h"
              className="type-display text-[2.25rem] leading-[1.06] text-balance md:text-[2.75rem]"
            >
              {contact.heading}
            </h2>
            <div className="flex items-start gap-4">
              {contact.photo ? (
                <Image
                  src={contact.photo.src}
                  alt={site.name}
                  width={64}
                  height={64}
                  className="h-16 w-16 shrink-0 rounded-full object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-background text-xl font-semibold text-link"
                >
                  SS
                </div>
              )}
              <div>
                <p className="type-title text-[1.375rem]">{site.name}</p>
                <p className="mt-1 text-[0.9375rem] text-muted">{contact.bio}</p>
              </div>
            </div>
            <a
              href={whatsappHref}
              className="inline-flex h-12 items-center gap-2.5 self-start rounded bg-accent px-6 text-[1.0625rem] font-semibold text-on-accent transition-opacity hover:opacity-90 lg:mt-auto"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 12a9 9 0 0 1-13.6 7.7L3 21l1.3-4.3A9 9 0 1 1 21 12z" />
              </svg>
              Chat on WhatsApp
            </a>
            <p className="-mt-2 text-muted">
              Or email{' '}
              <a href={emailHref} className="break-all text-link underline underline-offset-4">
                {contact.email}
              </a>
            </p>
          </div>
          <div className="border-t border-divider p-6 md:p-10 lg:border-t-0">
            <EnquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from 'next/image';
import { contact, emailHref, site, whatsappHref } from '@/content/site';
import { EnquiryForm } from './enquiry-form';

/** WhatsApp first, then the form, then email (PRD FR-9, Q2). The links work without JavaScript. */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-h" className="border-t border-divider">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 md:px-8 md:py-28">
        <h2
          id="contact-h"
          data-reveal
          className="type-display text-[2.5rem] leading-[1.06] text-balance md:text-6xl"
        >
          {contact.heading}
        </h2>
        <div className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-12">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-5">
              {contact.photo ? (
                <Image
                  src={contact.photo.src}
                  alt={site.name}
                  width={112}
                  height={112}
                  className="h-28 w-28 shrink-0 rounded object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex h-28 w-28 shrink-0 items-center justify-center rounded bg-surface text-4xl font-semibold text-link"
                >
                  SS
                </div>
              )}
              <div>
                <p className="type-title text-[1.625rem]">{site.name}</p>
                <p className="mt-1 text-muted">{contact.bio}</p>
              </div>
            </div>
            <a
              href={whatsappHref}
              className="inline-flex h-13 items-center gap-2.5 self-start rounded bg-accent px-6 text-[1.0625rem] font-semibold text-on-accent transition-opacity hover:opacity-90"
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
            <p className="text-muted">
              Or email{' '}
              <a href={emailHref} className="break-all text-link underline underline-offset-4">
                {contact.email}
              </a>
            </p>
          </div>
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}

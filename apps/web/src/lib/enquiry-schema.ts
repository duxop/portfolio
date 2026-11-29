import { z } from 'zod';

const PHONE = /^\+?[\d\s()-]{7,20}$/;

/** Trims text and turns an empty field into "not given". */
const clean = (v: unknown) => (typeof v === 'string' ? v.trim() || undefined : v);
const field = <T extends z.ZodType>(schema: T) => z.preprocess(clean, schema);

/** The enquiry form's rules (PRD FR-10, ARCHITECTURE §4). The API is the real check. */
export const enquirySchema = z
  .object({
    name: field(z.string('Enter your name.').max(100, 'Keep your name under 100 characters.')),
    phone: field(z.string().regex(PHONE, 'Enter a phone number, like +91 98765 43210.').optional()),
    email: field(
      z
        .email('Enter an email address, like name@example.com.')
        .max(200, 'That email is too long.')
        .optional(),
    ),
    message: field(
      z
        .string('Tell me a little about how your business runs.')
        .max(2000, 'Keep it under 2,000 characters.'),
    ),
    business: field(z.string().max(100, 'Keep the business name under 100 characters.').optional()),
  })
  .refine((d) => d.phone || d.email, {
    message: 'Give a phone number or an email, so I can reply.',
    path: ['phone'],
    // Run even when other fields fail, so the visitor sees every problem at once.
    when: (ctx) => typeof ctx.value === 'object' && ctx.value !== null,
  });

export type Enquiry = z.infer<typeof enquirySchema>;

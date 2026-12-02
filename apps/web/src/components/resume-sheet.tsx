import Link from 'next/link';
import { type CSSProperties, Fragment, type ReactNode } from 'react';
import { resume } from '@/content/resume';
import { socialIcons } from '@/content/social-icons';

// The résumé, designed for the screen (ADR 0017): the same words as the PDF, set in the site's
// type, in whichever world it opens. Download PDF gives the real file. Its colour comes from that
// world's roles, and each project carries its own (ADR 0024).

/** The header's wash: the world's pulse from the left, the clinic's teal from the right. */
const WASH =
  'radial-gradient(55% 130% at 0% 0%, color-mix(in oklab, var(--pulse) 22%, transparent), transparent 72%), radial-gradient(45% 130% at 100% 0%, color-mix(in oklab, var(--ink-clinic) 14%, transparent), transparent 72%)';

/** A small mark for each way to reach me: a drawn phone, envelope and globe, the profiles' own logos. */
function ContactIcon({ href }: { href: string }) {
  const logo = href.includes('linkedin')
    ? socialIcons.linkedin
    : href.includes('github')
      ? socialIcons.github
      : null;
  if (logo) {
    return (
      <svg viewBox="0 0 24 24" className="size-3.5 shrink-0" aria-hidden="true">
        <path fill="currentColor" d={logo} />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-3.5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {href.startsWith('tel:') ? (
        <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2" />
      ) : href.startsWith('mailto:') ? (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </>
      ) : (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18" />
        </>
      )}
    </svg>
  );
}

/** Sets the **bold** runs of a line as strong text. */
function Rich({ text }: { text: string }) {
  return text.split('**').map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-semibold text-foreground">
        {part}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

function Heading({ n, children }: { n: string; children: ReactNode }) {
  return (
    <h3 className="type-label mb-6 flex items-center gap-3 text-[0.75rem] text-muted">
      <span>
        <span className="text-pulse">{n}</span> / {children}
      </span>
      <span
        aria-hidden="true"
        className="h-px flex-1 bg-linear-to-r from-pulse/40 to-transparent"
      />
    </h3>
  );
}

function Points({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-3 grid gap-2">
      {items.map((p) => (
        <li
          key={p}
          className="relative pl-4 before:absolute before:top-[0.7em] before:left-0 before:h-px before:w-2 before:bg-pulse"
        >
          <Rich text={p} />
        </li>
      ))}
    </ul>
  );
}

export function ResumeSheet() {
  const r = resume;
  const l = r.labels;
  return (
    <article className="px-5 py-8 text-[0.9375rem] leading-relaxed text-muted md:px-12 md:py-12">
      <header
        className="-mx-5 -mt-8 border-b border-divider px-5 pt-8 pb-8 md:-mx-12 md:-mt-12 md:px-12 md:pt-12 md:pb-10"
        style={{ backgroundImage: WASH }}
      >
        <p className="type-label text-[0.75rem] text-pulse">{r.role}</p>
        <h2
          id="resume-h"
          className="mt-3 text-[2.5rem] leading-none font-bold tracking-[-0.03em] text-foreground md:text-[3.5rem]"
        >
          {r.name}
        </h2>
        <ul className="mt-6 flex flex-wrap gap-2">
          {r.contact.map((c) => (
            <li key={c.href}>
              <a
                href={c.href}
                {...(c.href.startsWith('http') && { target: '_blank', rel: 'noopener' })}
                className="inline-flex items-center gap-1.5 rounded-full border border-pulse/30 bg-background/50 px-3 py-1.5 text-[0.75rem] break-all text-foreground transition-colors hover:border-pulse"
              >
                <span className="text-pulse">
                  <ContactIcon href={c.href} />
                </span>
                {c.label}
              </a>
            </li>
          ))}
        </ul>
      </header>

      <dl aria-label={l.glance} className="grid grid-cols-2 border-b border-divider md:grid-cols-4">
        {r.glance.map((g, i) => (
          <div
            key={g.label}
            className={`flex flex-col-reverse justify-end py-5 pr-4 ${i % 2 ? 'border-l border-divider pl-4' : ''} ${i === 2 ? 'border-t border-divider md:border-t-0 md:border-l md:pl-4' : ''} ${i === 3 ? 'border-t md:border-t-0' : ''}`}
          >
            <dt className="mt-2 text-[0.8125rem] leading-snug">{g.label}</dt>
            <dd className="text-[2rem] leading-none font-bold tracking-[-0.02em] text-pulse">
              {g.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-12 grid gap-12 md:grid-cols-[minmax(0,1fr)_16rem] md:gap-14">
        <div className="grid content-start gap-12">
          <section>
            <Heading n="01">{l.experience}</Heading>
            <ol className="grid gap-9 border-l border-divider pl-6">
              {r.experience.map((job, i) => (
                <li key={job.org} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute top-[0.55rem] -left-[1.85rem] size-2.5 rounded-full ring-4 ring-surface ${i === 0 ? 'bg-pulse shadow-[0_0_12px_var(--pulse)]' : 'bg-divider'}`}
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="text-[1.125rem] font-semibold text-foreground">{job.org}</h4>
                    <p className="type-label text-[0.75rem]">{job.when}</p>
                  </div>
                  <p className="mt-1 text-[0.875rem]">
                    <span className="text-foreground">{job.role}</span>
                    {job.stack && <> · {job.stack}</>} · {job.where}
                  </p>
                  <Points items={job.points} />
                </li>
              ))}
            </ol>
          </section>

          <section>
            <Heading n="02">{l.projects}</Heading>
            <div className="grid gap-5">
              {r.projects.map((p) => (
                <div
                  key={p.name}
                  className="rounded-lg border border-l-[3px] border-divider border-l-(--tone) bg-background/40 bg-linear-to-r from-(--tone)/10 to-transparent to-60% p-5"
                  style={{ '--tone': `var(--ink-${p.project})` } as CSSProperties}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="text-[1.125rem] font-semibold text-foreground">
                      <span className="text-(--tone)">{p.name}</span>{' '}
                      <span className="font-normal text-muted">· {p.what}</span>
                    </h4>
                    {p.when && <p className="type-label text-[0.75rem]">{p.when}</p>}
                  </div>
                  <p className="mt-1 text-[0.75rem]">{p.stack}</p>
                  <Points items={p.points} />
                  <p className="type-label mt-4 flex flex-wrap gap-4 text-[0.75rem]">
                    <Link href={p.href} className="text-link underline-offset-4 hover:underline">
                      {l.caseStudy}
                    </Link>
                    {p.live && (
                      <a
                        href={p.live.href}
                        target="_blank"
                        rel="noopener"
                        className="text-link underline-offset-4 hover:underline"
                      >
                        {p.live.label}
                      </a>
                    )}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="grid content-start gap-12">
          <section>
            <Heading n="03">{l.education}</Heading>
            <h4 className="font-semibold text-foreground">{r.education.school}</h4>
            <p className="mt-1 text-[0.875rem]">{r.education.degree}</p>
            <p className="type-label mt-2 text-[0.75rem]">
              {r.education.when} · {r.education.where}
            </p>
          </section>
          <section>
            <Heading n="04">{l.skills}</Heading>
            <div className="grid gap-5">
              {r.skills.map((s) => (
                <div key={s.group}>
                  <h4 className="mb-2 text-[0.8125rem] font-semibold text-foreground">{s.group}</h4>
                  <ul className="flex flex-wrap gap-1.5">
                    {s.items.map((item) => (
                      <li
                        key={item}
                        className="rounded border border-pulse/25 bg-pulse/5 px-2 py-1 text-[0.6875rem] leading-tight text-foreground"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
          <section>
            <Heading n="05">{l.achievements}</Heading>
            <Points items={r.achievements} />
          </section>
        </aside>
      </div>
    </article>
  );
}

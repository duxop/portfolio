import Link from 'next/link';
import { type CSSProperties, Fragment, type ReactNode } from 'react';
import { resume } from '@/content/resume';
import { socialIcons } from '@/content/social-icons';

// The résumé, designed for the screen (ADR 0017): the PDF's words in the PDF's structure (one
// column; the same sections in the same order, ADR 0030), set in the site's type, in whichever world
// it opens. Download PDF gives the real file. Its colour comes from that world's roles, and each
// project carries its own (ADR 0024).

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

/** A drawn mark for each section, in the PDF's order. */
const SECTION_ICONS = {
  education: (
    <>
      <path d="M2 9.5 12 5l10 4.5L12 14z" />
      <path d="M6 11.5V16c3.5 2.5 8.5 2.5 12 0v-4.5" />
    </>
  ),
  experience: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 13h18" />
    </>
  ),
  projects: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />,
  achievements: (
    <>
      <path d="M8 4h8v5a4 4 0 0 1-8 0z" />
      <path d="M8 6H5.5a2.5 2.5 0 0 0 2.6 4M16 6h2.5a2.5 2.5 0 0 1-2.6 4M12 13v4M8.5 20h7" />
    </>
  ),
  skills: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="m7 10 3 2.5L7 15M12.5 15H17" />
    </>
  ),
};

/** A section title over a rule, as in the PDF, with its mark in the world's colour. */
function Heading({ icon, children }: { icon: keyof typeof SECTION_ICONS; children: ReactNode }) {
  return (
    <h3 className="mb-4">
      <span className="flex items-center gap-2.5 text-[1.125rem] font-semibold text-foreground">
        <span className="grid size-7 place-items-center rounded-md bg-pulse/12 text-pulse">
          <svg
            viewBox="0 0 24 24"
            className="size-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {SECTION_ICONS[icon]}
          </svg>
        </span>
        {children}
      </span>
      <span
        aria-hidden="true"
        className="mt-2 block h-px bg-linear-to-r from-pulse/70 via-divider to-divider"
      />
    </h3>
  );
}

/** Two lines as the PDF sets them: what and when, then the detail and where. */
function Entry({
  title,
  when,
  detail,
  where,
}: {
  title: ReactNode;
  when?: string;
  detail?: ReactNode;
  where?: string;
}) {
  return (
    <>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h4 className="text-foreground">{title}</h4>
        {when && <p className="text-[0.8125rem] whitespace-nowrap text-pulse">{when}</p>}
      </div>
      {(detail || where) && (
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 text-[0.875rem] italic">
          <p>{detail}</p>
          {where && <p className="whitespace-nowrap">{where}</p>}
        </div>
      )}
    </>
  );
}

/** The bullets, with a dot in the world's colour, or the project's. */
function Points({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-2 grid gap-1.5">
      {items.map((p) => (
        <li
          key={p}
          className="relative pl-5 before:absolute before:top-[0.6em] before:left-1.5 before:size-1.5 before:rounded-full before:bg-[var(--mark,var(--pulse))]"
        >
          <Rich text={p} />
        </li>
      ))}
    </ul>
  );
}

const Bar = () => <span className="text-divider not-italic"> | </span>;

export function ResumeSheet() {
  const r = resume;
  const l = r.labels;
  return (
    <article className="text-[0.9375rem] leading-relaxed text-muted">
      <header
        className="border-b border-divider px-5 pt-9 pb-8 text-center md:px-16 md:pt-12 md:pb-10"
        style={{ backgroundImage: WASH }}
      >
        <h2
          id="resume-h"
          className="text-[2.5rem] leading-none font-bold tracking-[-0.03em] text-foreground md:text-[3.25rem]"
        >
          {r.name}
        </h2>
        <ul className="mx-auto mt-5 flex max-w-[44rem] flex-wrap justify-center gap-x-5 gap-y-2 text-[0.8125rem]">
          {r.contact.map((c) => (
            <li key={c.href}>
              <a
                href={c.href}
                {...(c.href.startsWith('http') && { target: '_blank', rel: 'noopener' })}
                className="inline-flex items-center gap-1.5 break-all text-foreground underline decoration-pulse/40 underline-offset-4 transition-colors hover:decoration-pulse"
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

      <div className="grid gap-10 px-5 py-9 md:px-16 md:py-11">
        <section>
          <Heading icon="education">{l.education}</Heading>
          <div className="pl-1 md:pl-3">
            <Entry
              title={<strong className="font-semibold">{r.education.school}</strong>}
              when={r.education.when}
              detail={r.education.degree}
              where={r.education.where}
            />
          </div>
        </section>

        <section>
          <Heading icon="experience">{l.experience}</Heading>
          <div className="grid gap-6 pl-1 md:pl-3">
            {r.experience.map((job) => (
              <div key={job.org}>
                <Entry
                  title={<strong className="font-semibold">{job.org}</strong>}
                  when={job.when}
                  detail={
                    <>
                      <span className="text-foreground">{job.role}</span>
                      {job.stack && (
                        <>
                          <Bar />
                          {job.stack}
                        </>
                      )}
                    </>
                  }
                  where={job.where}
                />
                <Points items={job.points} />
              </div>
            ))}
          </div>
        </section>

        <section>
          <Heading icon="projects">{l.projects}</Heading>
          <div className="grid gap-6 pl-1 md:pl-3">
            {r.projects.map((p) => (
              <div
                key={p.name}
                style={
                  {
                    '--tone': `var(--ink-${p.project})`,
                    '--mark': `var(--ink-${p.project})`,
                  } as CSSProperties
                }
              >
                <Entry
                  title={
                    <>
                      <Link
                        href={p.href}
                        aria-label={`${p.name}, ${l.caseStudy}`}
                        className="font-semibold text-(--tone) underline-offset-4 hover:underline"
                      >
                        {p.name}
                      </Link>
                      {p.live && (
                        <a
                          href={p.live.href}
                          target="_blank"
                          rel="noopener"
                          aria-label={p.live.label}
                          className="ml-1.5 inline-flex align-[-0.1em] text-(--tone) hover:opacity-80"
                        >
                          <ContactIcon href={p.live.href} />
                        </a>
                      )}
                      <Bar />
                      <span className="text-[0.875rem] text-muted italic">
                        {p.what} ({p.stack})
                      </span>
                    </>
                  }
                  when={p.when}
                />
                <Points items={p.points} />
              </div>
            ))}
          </div>
        </section>

        <section>
          <Heading icon="achievements">{l.achievements}</Heading>
          <div className="pl-1 md:pl-3">
            <Points items={r.achievements} />
          </div>
        </section>

        <section>
          <Heading icon="skills">{l.skills}</Heading>
          <ul className="grid gap-1 pl-1 md:pl-3">
            {r.skills.map((s) => (
              <li key={s.group}>
                <strong className="font-semibold text-foreground">{s.group}</strong>:{' '}
                {s.items.join(', ')}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}

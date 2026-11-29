import { process } from '@/content/site';

/** Observe → Map → Build → Hand over, with what the client gives and gets (PRD FR-8). */
export function HowIWork() {
  return (
    <section id="how" aria-labelledby="work-h" className="border-t border-divider">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-28">
        <div data-reveal className="flex flex-col gap-3">
          <p className="type-label text-[0.8125rem] text-muted">{process.eyebrow}</p>
          <h2
            id="work-h"
            className="type-display text-[2.5rem] leading-[1.06] text-balance md:text-6xl"
          >
            {process.heading}
          </h2>
        </div>
        <div className="relative mt-12">
          <div
            aria-hidden="true"
            data-draw
            className="absolute inset-x-0 top-0 hidden h-0.5 origin-left bg-accent lg:block"
          />
          <ol className="grid gap-10 border-l-2 border-divider pl-6 lg:grid-cols-4 lg:gap-8 lg:border-t-2 lg:border-l-0 lg:pl-0">
            {process.steps.map((s, i) => (
              <li key={s.name} data-reveal className="relative flex flex-col gap-3 lg:pt-8">
                <span
                  aria-hidden="true"
                  className="absolute top-1 -left-[1.95rem] h-3 w-3 rounded-full border-2 border-accent bg-background lg:-top-[0.45rem] lg:left-0"
                />
                <p className="type-label text-[0.8125rem] text-link">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="type-title text-[1.75rem] leading-tight">{s.name}</h3>
                <p>{s.what}</p>
                <dl className="grid grid-cols-[auto_1fr] gap-x-2 text-[0.9375rem] text-muted">
                  <dt>You give:</dt>
                  <dd>{s.give}</dd>
                  <dt>You get:</dt>
                  <dd>{s.get}</dd>
                </dl>
                <p className="type-label text-[0.8125rem] text-muted">{s.duration}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

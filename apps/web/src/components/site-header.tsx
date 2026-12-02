import Link from 'next/link';
import { Dock } from '@/components/dock';
import { BackLink } from '@/components/lift';
import { ResumeDialog, ResumeLink } from '@/components/resume-link';
import { site } from '@/content/site';

/**
 * The slim header (UI_DESIGN §4.0, ADR 0015). At home it links to the sections; in a project
 * world it leads back home. Both offer the résumé and "Let's talk". It also carries the dock and
 * the page's one résumé dialog (ADR 0017). It is clear glass over the colour field (ADR 0024);
 * from a tablet up the links sit in the middle column, so they are centred on the screen whatever
 * the two sides hold. It spans the whole width, so its ends line up with the ruler and the dock.
 */
export function SiteHeader({ inProject = false }: { inProject?: boolean }) {
  const home = inProject ? '/' : '';
  return (
    <>
      <a
        href="#main"
        className="fixed top-2 left-2 z-50 -translate-y-20 rounded bg-accent px-4 py-2 font-semibold text-on-accent focus:translate-y-0"
      >
        Skip to content
      </a>
      <header className="site-head fixed inset-x-0 top-0 z-40 h-12 border-b border-divider bg-background/25 backdrop-blur-xl backdrop-saturate-150">
        <div className="flex h-12 items-center justify-between gap-3 px-4 md:grid md:grid-cols-[1fr_auto_1fr] md:px-8">
          {inProject ? (
            <BackLink className="type-label text-[0.75rem] whitespace-nowrap text-muted hover:text-foreground md:justify-self-start">
              ← <span className="sr-only">Back to </span>All work
            </BackLink>
          ) : (
            <Link
              href="/"
              className="text-[1.0625rem] font-semibold tracking-tight whitespace-nowrap md:justify-self-start"
            >
              {site.name}
            </Link>
          )}
          <nav
            aria-label="Site"
            className="type-label hidden items-center gap-7 text-[0.75rem] text-muted md:flex"
          >
            {inProject ? (
              <BackLink className="hover:text-foreground">Work</BackLink>
            ) : (
              <a href="#work" className="hover:text-foreground">
                Work
              </a>
            )}
            <a href={`${home}#how`} className="hover:text-foreground">
              How I work
            </a>
            <a href={`${home}#contact`} className="hover:text-foreground">
              Contact
            </a>
            <Link href="/terminal" className="hover:text-foreground">
              Terminal
            </Link>
          </nav>
          <div className="flex items-center gap-2 md:justify-self-end">
            <ResumeLink className="type-label inline-flex h-8 items-center rounded-full border border-field px-4 text-[0.75rem] whitespace-nowrap transition-colors hover:border-foreground">
              Résumé<span className="sr-only"> (PDF)</span>
            </ResumeLink>
            <a
              href={`${home}#contact`}
              className="type-label inline-flex h-8 items-center rounded-full bg-accent px-4 text-[0.75rem] font-medium whitespace-nowrap text-on-accent transition-opacity hover:opacity-90"
            >
              Let’s talk
            </a>
          </div>
        </div>
      </header>
      <Dock />
      <ResumeDialog />
    </>
  );
}

import { contact, emailHref, site } from '@/content/site';

/**
 * One line: copyright, email, and the source for developers (UI_DESIGN §4.0). Its bottom padding
 * keeps the line above the work bar, which stays at the foot of the screen.
 */
export function SiteFooter() {
  return (
    <footer className="border-t border-divider">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-x-8 gap-y-3 px-4 pt-8 pb-24 text-sm text-muted md:px-8">
        <p>
          © {new Date().getFullYear()} {site.name} ·{' '}
          <a href={emailHref} className="underline underline-offset-4 hover:text-foreground">
            {contact.email}
          </a>
        </p>
        <p>
          <a
            href={site.repo}
            target="_blank"
            rel="noopener"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Source on GitHub ↗<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </footer>
  );
}

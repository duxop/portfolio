import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main
        id="main"
        className="mx-auto flex min-h-svh max-w-6xl items-center gap-16 px-4 pt-12 md:px-8"
      >
        <div className="flex flex-1 flex-col gap-5">
          <p className="type-label text-[0.8125rem] text-muted">Error 404</p>
          <h1 className="type-display text-6xl leading-[1.02] md:text-8xl">
            Nothing here but loose rock.
          </h1>
          <p className="max-w-[30em] text-muted">
            This page doesn’t exist, or it moved. The rest of the site is one scroll away.
          </p>
          <div>
            <Link
              href="/"
              className="type-label inline-flex h-11 items-center rounded-full bg-accent px-6 text-[0.8125rem] font-medium text-on-accent"
            >
              Back to the home page
            </Link>
          </div>
        </div>
        <svg viewBox="0 0 480 360" aria-hidden="true" className="hidden w-[22rem] md:block">
          <polygon points="120,200 170,160 220,190 206,250 136,256" className="fill-stone-600" />
          <polygon points="170,160 220,190 196,140" className="fill-stone-400" />
          <polygon points="260,240 290,224 312,246 296,270 266,266" className="fill-stone-600" />
          <polygon points="320,170 340,160 356,176 344,194 324,190" className="fill-stone-600" />
          <line x1="80" y1="290" x2="400" y2="290" className="stroke-divider" strokeWidth="2" />
        </svg>
      </main>
    </>
  );
}

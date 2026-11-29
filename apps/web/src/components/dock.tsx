'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { dock, socials } from '@/content/links';
import { socialIcons } from '@/content/social-icons';

// The dock (ADR 0017): Work and the social profiles, always in reach on the right. Work opens the
// two work boxes in the middle of the screen, with the profiles beside them. On a phone the dock
// is a slim Work tab on the right edge, and the profiles sit under the boxes. The boxes load when
// the pop-up first opens (fetched early when the pointer reaches the button), so they don't
// weigh on every page.

const loadBoxes = () => import('@/components/home/work-boxes');
const WorkBoxes = dynamic(() => loadBoxes().then((m) => m.WorkBoxes));

function Profiles({ className, icon }: { className: string; icon: string }) {
  return socials.map((s) => (
    <a
      key={s.name}
      href={s.href}
      target="_blank"
      rel="noopener me"
      title={s.name}
      className={className}
    >
      <svg viewBox="0 0 24 24" className={icon} aria-hidden="true">
        <path fill="currentColor" d={socialIcons[s.icon]} />
      </svg>
      <span className="sr-only">
        {s.name} {dock.newTab}
      </span>
    </a>
  ));
}

function GridIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true" fill="currentColor">
      <rect x="1" y="1" width="6" height="6" rx="1.2" />
      <rect x="9" y="1" width="6" height="6" rx="1.2" />
      <rect x="1" y="9" width="6" height="6" rx="1.2" />
      <rect x="9" y="9" width="6" height="6" rx="1.2" />
    </svg>
  );
}

/** The dock, on every page. */
export function Dock() {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  return (
    <>
      <aside
        aria-label={dock.label}
        className="fixed top-[42%] right-0 z-30 flex -translate-y-1/2 flex-col items-center gap-1 rounded-l-xl border border-r-0 border-divider bg-surface/85 p-1 shadow-[0_0.75rem_2rem_-0.75rem_rgb(0_0_0/0.5)] backdrop-blur-md lg:top-1/2 lg:right-5 lg:rounded-full lg:border-r lg:py-1.5"
      >
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
          onPointerEnter={() => void loadBoxes()}
          onFocus={() => void loadBoxes()}
          className="type-label flex cursor-pointer flex-col items-center gap-1.5 rounded-lg bg-accent px-1.5 py-3 text-[0.625rem] text-on-accent transition-opacity hover:opacity-90 lg:gap-1 lg:rounded-full lg:px-2.5 lg:py-2.5 lg:text-[0.5625rem]"
        >
          <GridIcon />
          <span className="[writing-mode:vertical-rl] lg:[writing-mode:horizontal-tb]">
            {dock.work}
          </span>
        </button>
        <span aria-hidden="true" className="mx-auto my-1 hidden h-px w-5 bg-divider lg:block" />
        <div className="hidden flex-col gap-0.5 lg:flex">
          <Profiles
            className="grid size-10 place-items-center rounded-full text-muted transition-colors hover:bg-background hover:text-foreground"
            icon="size-[1.05rem]"
          />
        </div>
      </aside>

      {open && (
        <dialog
          ref={dialog}
          aria-labelledby="work-pop-h"
          onClose={() => setOpen(false)}
          // A click on the backdrop closes it, like Escape.
          onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
          className="work-pop m-auto max-h-[94svh] w-[min(94vw,74rem)] max-w-none overflow-auto overscroll-contain rounded-xl border border-divider bg-surface p-0 text-foreground backdrop:bg-black/70 backdrop:backdrop-blur-sm"
        >
          <div className="grid gap-4 p-4 md:p-6">
            <div className="flex items-center gap-3">
              <h2 id="work-pop-h" className="type-label text-[0.75rem] text-muted">
                <span className="text-foreground">{dock.title}</span> · {dock.hint}
              </h2>
              <form method="dialog" className="ml-auto">
                <button
                  type="submit"
                  aria-label={dock.close}
                  className="grid size-9 cursor-pointer place-items-center rounded border border-field transition-colors hover:border-foreground"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </button>
              </form>
            </div>
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-6">
              <WorkBoxes />
              <div className="flex justify-center gap-2 lg:flex-col">
                <Profiles
                  className="grid size-11 place-items-center rounded-full border border-divider text-muted transition-colors hover:border-foreground hover:text-foreground"
                  icon="size-[1.1rem]"
                />
              </div>
            </div>
          </div>
        </dialog>
      )}
    </>
  );
}

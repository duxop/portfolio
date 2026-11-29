'use client';

import dynamic from 'next/dynamic';
import { type MouseEvent, type ReactNode, useEffect, useRef, useState } from 'react';
import { resumeHref, resumeViewer as t } from '@/content/links';

// The résumé on the page (ADR 0017): every Résumé link opens one dialog with the designed
// résumé and a Download PDF button for the real file. Without JavaScript, or opened in a new tab,
// the link is the PDF itself. The designed résumé loads when the dialog first opens (fetched early
// when the pointer reaches a link), so it doesn't weigh on every page.

const OPEN = 'resume:open';
const loadSheet = () => import('@/components/resume-sheet');
const ResumeSheet = dynamic(() => loadSheet().then((m) => m.ResumeSheet));

/** A link to the résumé. With the dialog on the page, a plain click opens it instead. */
export function ResumeLink({ className, children }: { className: string; children: ReactNode }) {
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    // The dialog cancels the event when it is there to take it.
    if (!dispatchEvent(new Event(OPEN, { cancelable: true }))) e.preventDefault();
  };
  return (
    <a
      href={resumeHref}
      target="_blank"
      rel="noopener"
      className={className}
      onClick={onClick}
      onPointerEnter={() => void loadSheet()}
      onFocus={() => void loadSheet()}
    >
      {children}
    </a>
  );
}

/** The one résumé dialog on a page. */
export function ResumeDialog() {
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onOpen = (e: Event) => {
      e.preventDefault();
      setOpen(true);
    };
    addEventListener(OPEN, onOpen);
    return () => removeEventListener(OPEN, onOpen);
  }, []);
  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  if (!open) return null;
  return (
    <dialog
      ref={dialog}
      aria-labelledby="resume-h"
      onClose={() => setOpen(false)}
      // A click on the backdrop closes it, like Escape.
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className="m-auto h-[min(94svh,64rem)] w-[min(94vw,68rem)] max-w-none overflow-hidden rounded-xl border border-divider bg-surface p-0 text-foreground backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-2 border-b border-divider px-4 py-3 md:px-6">
          <p className="type-label mr-auto text-[0.75rem] text-muted">{t.title}</p>
          <a
            href={resumeHref}
            download
            className="inline-flex h-9 items-center gap-2 rounded bg-accent px-3 text-[0.8125rem] font-semibold text-on-accent transition-opacity hover:opacity-90"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <path
                d="M6 1v7M3 5.5 6 8.5 9 5.5M1.5 11h9"
                stroke="currentColor"
                fill="none"
                strokeWidth="1.5"
              />
            </svg>
            {t.download}
          </a>
          <form method="dialog">
            <button
              type="submit"
              aria-label={t.close}
              className="grid size-9 cursor-pointer place-items-center rounded border border-field transition-colors hover:border-foreground"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
          </form>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <ResumeSheet />
        </div>
      </div>
    </dialog>
  );
}

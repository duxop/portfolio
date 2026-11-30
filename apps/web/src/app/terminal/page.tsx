import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site-header';
import { Terminal } from '@/components/terminal/terminal';
import { terminalData, terminalPage } from '@/content/terminal';
import { site } from '@/content/site';

export const metadata: Metadata = {
  title: `${terminalPage.title} · ${site.name}`,
  description: terminalPage.description,
  alternates: { canonical: '/terminal' },
  openGraph: {
    url: '/terminal',
    title: `${terminalPage.title} · ${site.name}`,
    description: terminalPage.description,
  },
};

/** The terminal page (ADR 0027): the profile README's "Play with it" lands here. */
export default function TerminalPage() {
  const { welcome, windowTitle, inputLabel, quick } = terminalPage;
  return (
    <>
      <SiteHeader inProject />
      <main id="main" className="tm-page">
        <h1 className="sr-only">{terminalPage.heading}</h1>
        <Terminal data={terminalData()} copy={{ welcome, windowTitle, inputLabel, quick }} />
      </main>
    </>
  );
}

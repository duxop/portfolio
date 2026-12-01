import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site-header';
import { Terminal } from '@/components/terminal/terminal';
import { loadCounts, terminalData, terminalPage } from '@/content/terminal';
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
export default async function TerminalPage() {
  const { welcome, windowTitle, inputLabel, quick } = terminalPage;
  const counts = await loadCounts();
  return (
    <>
      <SiteHeader inProject />
      <main id="main" className="tm-page">
        <h1 className="sr-only">{terminalPage.heading}</h1>
        <Terminal data={terminalData(counts)} copy={{ welcome, windowTitle, inputLabel, quick }} />
      </main>
    </>
  );
}

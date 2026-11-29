import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { World } from '@/components/work/world';
import { caseStudies, site } from '@/content/site';

// A project's world (ADR 0015, ADR 0019): the whole page takes the project's theme; the field
// behind it takes the project's colours.

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<'/work/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);
  if (!study) return {};
  return {
    title: `${study.title} · ${site.name}`,
    description: study.outcome,
    alternates: { canonical: `/work/${study.slug}` },
  };
}

export default async function WorkPage({ params }: PageProps<'/work/[slug]'>) {
  const { slug } = await params;
  const i = caseStudies.findIndex((s) => s.slug === slug);
  const study = caseStudies[i];
  if (!study) notFound();
  const next = caseStudies[(i + 1) % caseStudies.length]!;

  return (
    // No background of its own: the field behind every page shows through (ADR 0019).
    <div data-theme={study.project} className="min-h-svh text-foreground">
      <SiteHeader inProject />
      <main id="main">
        <World study={study} next={next} />
      </main>
      <SiteFooter />
    </div>
  );
}

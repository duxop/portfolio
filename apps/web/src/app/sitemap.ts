import type { MetadataRoute } from 'next';
import { caseStudies, site } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, changeFrequency: 'monthly', priority: 1 },
    { url: `${site.url}/terminal`, changeFrequency: 'monthly' },
    ...caseStudies.map((s) => ({
      url: `${site.url}/work/${s.slug}`,
      changeFrequency: 'monthly' as const,
    })),
  ];
}

import { MetadataRoute } from 'next';
import { getRoadmap, getWikiArticles, getEducationArticles } from '@/lib/notion';
import manifest from '@/data/backtest-explorer/manifest.json';

// lastModified is only set where we have a real content date. Using new Date() stamps
// every URL with the build time, which tells search engines nothing.
function realDate(value?: string) {
  if (!value) return undefined;
  const d = new Date(value);
  return isNaN(d.getTime()) ? undefined : d;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://solquant.xyz';

  const staticRoutes = [
    '',
    '/about',
    '/privacy',
    '/terms',
    '/strategies',
    '/education',
    '/docs',
    '/lab',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  const [roadmap, wiki, education] = await Promise.all([
    getRoadmap(),
    getWikiArticles(),
    getEducationArticles(),
  ]);

  const roadmapRoutes = (roadmap || [])
    .filter((item: any) => item.slug)
    .map((item: any) => ({
      url: `${baseUrl}/lab/${item.slug}`,
      lastModified: realDate(item.date),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }));

  const wikiRoutes = (wiki || [])
    .filter((item: any) => item.slug)
    .map((item: any) => ({
      url: `${baseUrl}/docs/${item.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }));

  const educationRoutes = (education || [])
    .filter((item: any) => item.slug)
    .map((item: any) => ({
      url: `${baseUrl}/education/${item.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }));

  // Backtest explorer pages. The older Notion /strategies/[slug] pages are thin
  // duplicates of these and are redirected in next.config.ts, so they are not listed.
  const explorerRoutes = (manifest.strategies || []).map((s: { id: string }) => ({
    url: `${baseUrl}/strategies/explore/${s.id}`,
    lastModified: realDate(manifest.generated_at),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  return [
    ...staticRoutes,
    ...roadmapRoutes,
    ...wikiRoutes,
    ...educationRoutes,
    ...explorerRoutes,
  ];
}

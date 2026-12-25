import { MetadataRoute } from 'next';
import { CANONICAL_DOMAIN, getAllCanonicalStudyPaths } from '@/lib/routes';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_APP_URL || CANONICAL_DOMAIN).replace(/\/+$/, '');
  const now = new Date();

  const topLevelRoutes: Array<{ path: string; priority: number; changeFrequency: 'daily' | 'weekly' }> = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' },
    { path: '/study', priority: 0.95, changeFrequency: 'weekly' },
    { path: '/midsem', priority: 0.9, changeFrequency: 'daily' },
    { path: '/endsem', priority: 0.9, changeFrequency: 'weekly' },
    { path: '/practice', priority: 0.85, changeFrequency: 'weekly' },
    { path: '/flashcards', priority: 0.85, changeFrequency: 'weekly' },
    { path: '/schedule', priority: 0.8, changeFrequency: 'weekly' },
  ];

  const studyPaths = getAllCanonicalStudyPaths()
    .filter((p) => p !== '/study')
    .map((p) => {
      const segments = p.split('/').filter(Boolean).length;
      const priority = segments === 2 ? 0.9 : segments === 3 ? 0.85 : 0.75;
      return {
        url: `${baseUrl}${p}`,
        lastModified: now,
        changeFrequency: 'weekly' as const,
        priority,
      };
    });

  return [
    ...topLevelRoutes.map((route) => ({
      url: `${baseUrl}${route.path}`,
      lastModified: now,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...studyPaths,
  ];
}

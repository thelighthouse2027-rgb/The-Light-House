import type { MetadataRoute } from 'next';
import { client } from '@/sanity/lib/client';

const SUPPORTED_LOCALES = ['en', 'de', 'fr', 'pl'] as const;
type LocaleCode = (typeof SUPPORTED_LOCALES)[number];

const BASE_URL = 'https://www.thelighthousee.com';

export const revalidate = 3600;

interface SanityServicePage {
  slug: string;
  _updatedAt?: string;
}

function buildLanguageAlternates(routePath: string): Record<string, string> {
  const entries: Record<string, string> = {
    'x-default': `${BASE_URL}/en${routePath}`,
  };

  for (const lang of SUPPORTED_LOCALES) {
    entries[lang] = `${BASE_URL}/${lang}${routePath}`;
  }

  return entries;
}

function sanitizeSlug(rawSlug?: string): string | null {
  if (!rawSlug) return null;
  const trimmed = rawSlug.trim();
  if (!trimmed || trimmed === '/' || trimmed === '$') return null;

  const cleaned = trimmed.replace(/^\/+/, '').replace(/^\$+/, '').trim();
  if (!cleaned || cleaned.includes('$')) return null;

  return cleaned;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const sitemapEntries: MetadataRoute.Sitemap = [];
  const now = new Date();

  const staticRoutes: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
    priority: number;
  }> = [
    { path: '', changeFrequency: 'daily', priority: 1.0 },
    { path: '/services', changeFrequency: 'daily', priority: 0.9 },
    { path: '/about', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/contact', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/media', changeFrequency: 'weekly', priority: 0.75 },
    { path: '/privacy', changeFrequency: 'monthly', priority: 0.4 },
    { path: '/terms', changeFrequency: 'monthly', priority: 0.4 },
  ];

  for (const route of staticRoutes) {
    const alternates = { languages: buildLanguageAlternates(route.path) };

    for (const lang of SUPPORTED_LOCALES) {
      sitemapEntries.push({
        url: `${BASE_URL}/${lang}${route.path}`,
        lastModified: now,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates,
      });
    }
  }

  try {
    const sanityPages = await client.fetch<SanityServicePage[]>(`
      *[_type == "flexiblePage" && defined(slug.current) && isActive != false] {
        "slug": slug.current,
        _updatedAt
      }
    `);

    const seenSlugs = new Set<string>();

    for (const page of sanityPages) {
      const cleanSlug = sanitizeSlug(page.slug);
      if (!cleanSlug || seenSlugs.has(cleanSlug)) continue;
      seenSlugs.add(cleanSlug);

      const servicePath = `/services/${cleanSlug}`;
      const alternates = { languages: buildLanguageAlternates(servicePath) };
      const lastModified = page._updatedAt ? new Date(page._updatedAt) : now;

      for (const lang of SUPPORTED_LOCALES) {
        sitemapEntries.push({
          url: `${BASE_URL}/${lang}${servicePath}`,
          lastModified,
          changeFrequency: 'weekly',
          priority: 0.85,
          alternates,
        });
      }
    }
  } catch (error) {
    console.error('Error fetching Sanity pages for sitemap:', error);
  }

  return sitemapEntries;
}

import type { MetadataRoute } from 'next';
import { client } from '@/sanity/lib/client';

const SUPPORTED_LOCALES = ['en', 'de', 'fr', 'pl'] as const;
type LocaleCode = (typeof SUPPORTED_LOCALES)[number];

const BASE_URL = 'https://www.thelighthousee.com';
const BRAND_NAME = 'The Light House';
const STATIC_LAST_MOD = new Date('2026-12-10');

export const revalidate = 3600;

const SITEMAP_ENTITY_PROFILES = [
  'https://maps.app.goo.gl/gzKJCPirGvcorPrT7',
  'https://g.page/r/Ce5BwiKcBEpPEBM/review',
  'https://www.padi.com/dive-center/egypt/the-lighthouse-diving-center/',
  'https://www.cdws.travel/members/safari-boats/hurghada/thelighthouse/7181',
  'https://www.tripadvisor.com/Attraction_Review-g27118717-d34863356-Reviews-The_Light_House_Diving_Center-Hurghada_1_Hurghada_Red_Sea_and_Sinai.html',
  'https://www.facebook.com/profile.php?id=61594850792813',
  'https://www.instagram.com/thelighthouse_hurghada/',
  'https://www.tiktok.com/@thelighthouse_hurghada',
];

const LOCALE_GEO_CONTEXT: Record<LocaleCode, string> = {
  en: 'Diving in Hurghada at The Light House Diving Center (PADI #7181, CDWS #101289), Long Beach Resort, Hurghada, Red Sea, Egypt.',
  de: 'Tauchen in Hurghada bei The Light House Diving Center (PADI #7181, CDWS #101289), Long Beach Resort, Hurghada, Rotes Meer.',
  fr: 'Plongée à Hurghada avec The Light House Diving Center (PADI #7181, CDWS #101289), Long Beach Resort, Hurghada, mer Rouge.',
  pl: 'Nurkowanie w Hurghadzie z The Light House Diving Center (PADI #7181, CDWS #101289), Long Beach Resort, Hurghada, Morze Czerwone.',
};

interface SanitySitemapPage {
  slug?: string;
  _updatedAt?: string;
  titleEn?: string;
  aiSummary?: string;
  geoEntities?: string;
  mainImageUrl?: string;
  mediaUrls?: string[];
}

interface SanitySitemapPayload {
  pages: SanitySitemapPage[];
  bannerMedia?: string[];
}

function buildLanguageAlternates(routePath: string) {
  const languages: Record<string, string> = {
    'x-default': `${BASE_URL}/en${routePath}`,
  };
  for (const lang of SUPPORTED_LOCALES) {
    languages[lang] = `${BASE_URL}/${lang}${routePath}`;
  }
  return { languages };
}

function sanitizeSlug(rawSlug?: string): string | null {
  if (!rawSlug) return null;
  const cleaned = rawSlug.trim().replace(/^\/+/, '').replace(/^\$+/, '').trim();
  if (!cleaned || cleaned === '/' || cleaned === '$' || cleaned.includes('$')) return null;
  return cleaned;
}

function toAbsoluteMediaUrl(rawUrl?: string | null): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) return trimmed;
  const cleanPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return `${BASE_URL}${cleanPath}`;
}

function cleanSnippet(rawText?: string | null, maxLen = 220): string {
  if (!rawText) return '';
  const normalized = String(rawText).replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLen) return normalized;
  return `${normalized.slice(0, maxLen).trim()}…`;
}

function buildRichMedia(
  urls: Array<string | undefined | null>,
  label: string,
  lang: LocaleCode,
  options?: { geoSummary?: string; localEntities?: string }
) {
  const uniqueUrls = Array.from(
    new Set(urls.map(toAbsoluteMediaUrl).filter((u): u is string => Boolean(u)))
  );

  const summaryPart = cleanSnippet(options?.geoSummary, 160);
  const entitiesPart = cleanSnippet(options?.localEntities, 90);
  const baseContext = LOCALE_GEO_CONTEXT[lang];

  const videoDescription = [
    `${label} — ${BRAND_NAME}.`,
    summaryPart || baseContext,
    entitiesPart ? `Locations & credentials: ${entitiesPart}.` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const images: string[] = [];
  const videos: Array<{
    title: string;
    description: string;
    thumbnail_loc: string;
    content_loc: string;
  }> = [];

  for (const mediaUrl of uniqueUrls) {
    if (/\.(mp4|webm|mov|m4v)(\?|$)/i.test(mediaUrl)) {
      videos.push({
        title: `${label} — ${BRAND_NAME} Hurghada`,
        description: videoDescription,
        thumbnail_loc: `${BASE_URL}/diving.webp`,
        content_loc: mediaUrl,
      });
    } else {
      images.push(mediaUrl);
    }
  }

  return {
    ...(images.length > 0 ? { images } : {}),
    ...(videos.length > 0 ? { videos } : {}),
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];

  let sanityData: SanitySitemapPayload = { pages: [], bannerMedia: [] };
  try {
    sanityData = await client.fetch<SanitySitemapPayload>(`{
      "pages": *[_type == "flexiblePage" && defined(slug.current) && isActive != false && !(seo.noIndex == true)] {
        "slug": slug.current,
        _updatedAt,
        "titleEn": coalesce(pageTitle.en, pageTitle),
        "aiSummary": coalesce(aiAnswerSummary.en, aiAnswerSummary),
        "geoEntities": coalesce(geoEntities.en, geoEntities),
        "mainImageUrl": mainCoverImage.asset->url,
        "mediaUrls": [
          ...sections[].image.asset->url,
          ...sections[].bgImage.asset->url,
          ...sections[].bgVideoUrl,
          ...sections[].video.asset->url,
          ...sections[].bgVideo.asset->url,
          ...sections[].slides[].image.asset->url,
          ...sections[].cards[].cardImage.asset->url,
          ...sections[].cards[].miniSliderImages[].asset->url
        ]
      },
      "bannerMedia": *[_type == "promoBanner"][0]{
        "urls": [image.asset->url, video.asset->url, bgVideoUrl]
      }.urls
    }`);
  } catch (error) {
    console.error('Error fetching Sanity media & pages for sitemap:', error);
  }

  const globalMedia = Array.from(
    new Set(['/diving.webp', '/images/hero-bg.jpg', ...(sanityData.bannerMedia || [])])
  );

  const staticRoutes: Array<{
    path: string;
    label: string;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
    priority: number;
    media: string[];
  }> = [
    {
      path: '',
      label: 'Diving in Hurghada — Official Center',
      changeFrequency: 'daily',
      priority: 1.0,
      media: globalMedia,
    },
    {
      path: '/services',
      label: 'Diving Packages, PADI Courses & Snorkeling Trips',
      changeFrequency: 'daily',
      priority: 0.9,
      media: ['/diving.webp'],
    },
    {
      path: '/about',
      label: 'About The Light House Diving Center Hurghada',
      changeFrequency: 'weekly',
      priority: 0.85,
      media: ['/images/hero-bg.jpg'],
    },
    {
      path: '/contact',
      label: 'Contact & Book Diving in Hurghada',
      changeFrequency: 'weekly',
      priority: 0.85,
      media: [],
    },
    {
      path: '/media',
      label: 'Red Sea Diving & Safari Gallery',
      changeFrequency: 'weekly',
      priority: 0.8,
      media: globalMedia,
    },
    {
      path: '/search',
      label: 'Explore Diving Packages & Courses in Hurghada',
      changeFrequency: 'weekly',
      priority: 0.75,
      media: ['/diving.webp'],
    },
    {
      path: '/privacy',
      label: 'Privacy Policy',
      changeFrequency: 'monthly',
      priority: 0.4,
      media: [],
    },
    {
      path: '/terms',
      label: 'Terms & Conditions',
      changeFrequency: 'monthly',
      priority: 0.4,
      media: [],
    },
  ];

  for (const route of staticRoutes) {
    const alternates = buildLanguageAlternates(route.path);
    for (const lang of SUPPORTED_LOCALES) {
      const mediaPayload = buildRichMedia(route.media, route.label, lang);
      entries.push({
        url: `${BASE_URL}/${lang}${route.path}`,
        lastModified: STATIC_LAST_MOD,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates,
        ...mediaPayload,
      });
    }
  }

  const seenSlugs = new Set<string>();

  for (const page of sanityData.pages || []) {
    const cleanSlug = sanitizeSlug(page.slug);
    if (!cleanSlug || seenSlugs.has(cleanSlug)) continue;
    seenSlugs.add(cleanSlug);

    const servicePath = `/services/${cleanSlug}`;
    const alternates = buildLanguageAlternates(servicePath);
    const lastModified = page._updatedAt ? new Date(page._updatedAt) : STATIC_LAST_MOD;
    const combinedMedia = [page.mainImageUrl, ...(page.mediaUrls || [])];
    const pageLabel = page.titleEn || cleanSlug;

    for (const lang of SUPPORTED_LOCALES) {
      const mediaPayload = buildRichMedia(combinedMedia, pageLabel, lang, {
        geoSummary: page.aiSummary,
        localEntities: page.geoEntities,
      });
      entries.push({
        url: `${BASE_URL}/${lang}${servicePath}`,
        lastModified,
        changeFrequency: 'weekly',
        priority: 0.88,
        alternates,
        ...mediaPayload,
      });
    }
  }

  return entries;
}

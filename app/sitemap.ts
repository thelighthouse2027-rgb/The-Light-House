import type { MetadataRoute } from 'next';
import { client } from '@/sanity/lib/client';

const SUPPORTED_LOCALES = ['en', 'de', 'fr', 'pl'] as const;
type LocaleCode = (typeof SUPPORTED_LOCALES)[number];

const BASE_URL = 'https://www.thelighthousee.com';
const BRAND_NAME = 'The Light House';
const STATIC_LAST_MOD = new Date('2026-12-10');

export const revalidate = 3600;

export const SITEMAP_ENTITY_PROFILES = [
  'https://maps.app.goo.gl/gzKJCPirGvcorPrT7',
  'https://g.page/r/Ce5BwiKcBEpPEBM/review',
  'https://www.padi.com/dive-center/egypt/the-lighthouse-diving-center/',
  'https://www.cdws.travel/members/safari-boats/hurghada/thelighthouse/7181',
  'https://www.tripadvisor.com/Attraction_Review-g27118717-d34863356-Reviews-The_Light_House_Diving_Center-Hurghada_1_Hurghada_Red_Sea_and_Sinai.html',
  'https://www.facebook.com/profile.php?id=61594850792813',
  'https://www.instagram.com/thelighthouse_hurghada/',
  'https://www.tiktok.com/@thelighthouse_hurghada',
];

export const SITEMAP_MASTER_KEYWORDS = [
  // Primary Brand Dominance (The Light House / The Lighthouse / Light House / Light Divers)
  'The Light House', 'The Lighthouse', 'Light House', 'Lighthouse',
  'The Light House Hurghada', 'The Lighthouse Hurghada', 'Light House Hurghada', 'Lighthouse Hurghada',
  'Hurghada Lighthouse', 'Hurghada Light House', 'Light Hurghada', 'Light Divers',
  'Light Diver Hurghada', 'Light Divers Hurghada', 'Lighthouse Divers', 'Lighthouse Divers Hurghada',
  'The Light House Diving', 'The Lighthouse Diving', 'Light House Diving', 'Lighthouse Diving',
  'Diving Lighthouse', 'Diving Light House', 'Lighthouse Diving Hurghada', 'The Lighthouse Diving Hurghada',
  'The Light House Diving Center', 'The Lighthouse Diving Center', 'The Lighthouse Diving Centre',
  'The Lighthouse Center', 'The Light House Center', 'Light House Center', 'Lighthouse Center',
  'Center Lighthouse', 'Centre Lighthouse', 'Dive Center Lighthouse', 'Diving Center Lighthouse',
  'Diving Center Hurghada Lighthouse', 'Hurghada Diving Center Lighthouse', 'Lighthouse Dive Center Hurghada',
  'Dahab lighthouse center',

  // Core Hurghada & Red Sea Diving Dominance
  'diving in Hurghada', 'diving Hurghada', 'scuba diving Hurghada', 'scuba diving in Hurghada',
  'diving center', 'diving centre', 'diving center Hurghada', 'diving centre Hurghada',
  'dive center Hurghada', 'dive centre Hurghada', 'best diving center in Hurghada',
  'best dive center Hurghada', 'top diving center Hurghada', 'certified diving center Hurghada',
  'PADI diving center Hurghada', 'PADI dive center Hurghada', 'PADI 7181 Hurghada',
  'CDWS diving center Hurghada', 'CDWS 101289 Hurghada', 'Red Sea diving Hurghada',
  'Red Sea scuba diving Hurghada', 'Egypt Red Sea diving Hurghada',

  // Location & Reef Dominance (Long Beach Resort, Sahl Hasheesh, Makadi Bay, Giftun)
  'Long Beach Resort Hurghada diving', 'Long Beach Resort diving center',
  'diving at Long Beach Resort Hurghada', 'Long Beach Resort house reef diving',
  'Sahl Hasheesh diving', 'diving in Sahl Hasheesh', 'Sahl Hasheesh diving center',
  'Sahl Hasheesh scuba diving', 'Sahl Hasheesh snorkeling trips',
  'Makadi Bay diving', 'diving near Makadi Bay Hurghada', 'Hurghada beachfront diving center',
  'Abu Ramada diving Hurghada', 'Small Giftun diving', 'Umm Gamar diving', 'Marina Reef Hurghada',

  // PADI Courses & Beginner Dives
  'PADI courses Hurghada', 'scuba diving courses Hurghada', 'learn to dive Hurghada',
  'PADI Open Water Diver Hurghada', 'PADI Open Water course Hurghada',
  'PADI Advanced Open Water Hurghada', 'PADI Rescue Diver Hurghada',
  'PADI Divemaster Hurghada', 'PADI Discover Scuba Diving Hurghada',
  'introductory dive Hurghada', 'try dive Hurghada', 'beginner scuba diving Hurghada',
  'refresh dive Hurghada', 'night dive Hurghada', 'deep dive specialty Hurghada',

  // Boat Trips, Dolphin House, Sea Safari & Wrecks
  'daily boat diving Hurghada', 'daily diving packages Hurghada', '2 dives boat trip Hurghada',
  'house reef shore diving Hurghada', 'private diving boat Hurghada',
  'Dolphin House Hurghada', 'Dolphin House snorkeling Hurghada', 'swim with dolphins Hurghada',
  'snorkeling trips Hurghada', 'snorkeling in Hurghada', 'Giftun Island snorkeling Hurghada',
  'Orange Bay snorkeling Hurghada', 'Paradise Island snorkeling Hurghada',
  'Red Sea sea safari Hurghada', 'sea safari and water sports Hurghada',
  'wreck diving Hurghada', 'Red Sea wreck diving', 'SS Thistlegorm wreck diving Hurghada',
  'Salem Express wreck dive', 'Abu Nuhas wreck diving', 'Giannis D wreck dive', 'Carnatic wreck dive',

  // German (DE)
  'Tauchen in Hurghada', 'Tauchen Hurghada', 'Tauchbasis Hurghada', 'Tauchcenter Hurghada',
  'Tauchschule Hurghada', 'Beste Tauchbasis Hurghada', 'PADI Tauchbasis Hurghada',
  'PADI Tauchkurse Hurghada', 'PADI Open Water Hurghada', 'Tauchpaket Hurghada',
  'tägliche Bootstauchgänge Hurghada', 'Hausriff Tauchen Hurghada',
  'Schnuppertauchen Hurghada', 'Tauchen für Anfänger Hurghada',
  'The Lighthouse Tauchbasis Hurghada', 'Light House Tauchbasis Hurghada', 'Light Divers Hurghada',
  'lighthouse Tauchen Hurghada', 'Hurghada lighthouse Tauchen', 'light Hurghada Tauchen',
  'Long Beach Resort Hurghada Tauchen', 'Sahl Hasheesh Tauchen', 'Rotes Meer Tauchen Hurghada',
  'Dolphin House Hurghada Schnorcheln', 'Schnorchelausflug Hurghada',
  'Wracktauchen Hurghada', 'SS Thistlegorm Wracktauchen', 'Abu Nuhas Wracktauchen',

  // French (FR)
  'plongée à Hurghada', 'plongée Hurghada', 'plongée sous-marine Hurghada',
  'centre de plongée Hurghada', 'club de plongée Hurghada', 'école de plongée Hurghada',
  'meilleur centre de plongée Hurghada', 'centre PADI Hurghada', 'cours PADI Hurghada',
  'formation plongée Hurghada', 'Open Water Hurghada', 'forfait plongée Hurghada',
  'plongées quotidiennes bateau Hurghada', 'plongée récif maison Hurghada',
  'baptême de plongée Hurghada', 'plongée débutant Hurghada',
  'The Lighthouse Centre de Plongée Hurghada', 'Light House Plongée Hurghada', 'Light Divers Hurghada',
  'lighthouse plongée Hurghada', 'Hurghada lighthouse plongée', 'light Hurghada plongée',
  'Long Beach Resort Hurghada Plongée', 'Sahl Hasheesh Plongée', 'plongée mer Rouge Hurghada',
  'Dolphin House Hurghada Snorkeling', 'excursion snorkeling Hurghada',
  'plongée épaves Mer Rouge', 'plongée épave Thistlegorm Hurghada',

  // Polish (PL)
  'nurkowanie w Hurghadzie', 'nurkowanie Hurghada', 'centrum nurkowe Hurghada',
  'baza nurkowa Hurghada', 'szkoła nurkowania Hurghada', 'najlepsze centrum nurkowe Hurghada',
  'centrum nurkowe PADI Hurghada', 'kursy PADI Hurghada', 'kurs nurkowania Hurghada',
  'Open Water Hurghada', 'pakiety nurkowe Hurghada', 'codzienne nurkowanie z łodzi Hurghada',
  'rafa domowa Hurghada', 'nurkowanie próbne Hurghada', 'nurkowanie dla początkujących Hurghada',
  'The Lighthouse Centrum Nurkowe Hurghada', 'Light House Nurkowanie Hurghada', 'Light Divers Hurghada',
  'lighthouse nurkowanie Hurghada', 'Hurghada lighthouse nurkowanie', 'light Hurghada nurkowanie',
  'Long Beach Resort Hurghada Nurkowanie', 'Sahl Hasheesh Nurkowanie', 'nurkowanie Morze Czerwone Hurghada',
  'Dolphin House Hurghada Snorkeling', 'wycieczki snorkeling Hurghada',
  'nurkowanie wrakowe Hurghada', 'wrak Thistlegorm nurkowanie',
];

const LOCALE_GEO_TAGLINE: Record<LocaleCode, string> = {
  en: 'Diving in Hurghada | The Light House, The Lighthouse, Light House, Light Divers & Hurghada Lighthouse (PADI #7181 • CDWS #101289) at Long Beach Resort, Sahl Hasheesh Road, Hurghada, Red Sea, Egypt',
  de: 'Tauchen in Hurghada | The Light House, The Lighthouse, Light House, Light Divers & Hurghada Lighthouse Tauchbasis (PADI #7181 • CDWS #101289) im Long Beach Resort, Sahl Hasheesh Road, Hurghada, Rotes Meer',
  fr: 'Plongée à Hurghada | The Light House, The Lighthouse, Light House, Light Divers & Hurghada Lighthouse Centre de Plongée (PADI #7181 • CDWS #101289) au Long Beach Resort, route de Sahl Hasheesh, Hurghada',
  pl: 'Nurkowanie w Hurghadzie | The Light House, The Lighthouse, Light House, Light Divers & Hurghada Lighthouse Centrum Nurkowe (PADI #7181 • CDWS #101289) w Long Beach Resort, Sahl Hasheesh Road, Hurghada',
};

interface SanitySitemapPayload {
  pages: Array<{
    slug?: string;
    _updatedAt?: string;
    titleEn?: string;
    mainImageUrl?: string;
    mediaUrls?: string[];
  }>;
  bannerMedia?: string[];
}

function buildLanguageAlternates(routePath: string) {
  const languages: Record<string, string> = { 'x-default': `${BASE_URL}/en${routePath}` };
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

function buildRichMedia(
  urls: Array<string | undefined | null>,
  label: string,
  lang: LocaleCode,
  keywordSliceStart: number
) {
  const uniqueUrls = Array.from(
    new Set(urls.map(toAbsoluteMediaUrl).filter((u): u is string => Boolean(u)))
  );

  const kwChunk = SITEMAP_MASTER_KEYWORDS.slice(keywordSliceStart, keywordSliceStart + 18).join(', ');
  const geoNote = LOCALE_GEO_TAGLINE[lang];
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
        title: `${label} — ${BRAND_NAME} | The Lighthouse, Light House & Light Divers Hurghada`,
        description: `${geoNote}. Keywords: ${kwChunk}.`,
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
      "pages": *[_type == "flexiblePage" && defined(slug.current) && isActive != false] {
        "slug": slug.current,
        _updatedAt,
        "titleEn": coalesce(pageTitle.en, pageTitle),
        "mainImageUrl": mainCoverImage.asset->url,
        "mediaUrls": [
          ...sections[].image.asset->url,
          ...sections[].bgImage.asset->url,
          ...sections[].bgVideoUrl,
          ...sections[].video.asset->url,
          ...sections[].bgVideo.asset->url,
          ...sections[].slides[].image.asset->url,
          ...sections[].cards[].cardImage.asset->url
        ]
      },
      "bannerMedia": *[_type == "promoBanner"][0]{
        "urls": [image.asset->url, video.asset->url, bgVideoUrl]
      }.urls
    }`);
  } catch (error) {
    console.error('Error fetching Sanity media & pages for sitemap:', error);
  }

  const globalMedia = ['/diving.webp', '/images/hero-bg.jpg', ...(sanityData.bannerMedia || [])];

  const staticRoutes: Array<{
    path: string;
    label: string;
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
    priority: number;
    media: string[];
  }> = [
    { path: '', label: 'Diving in Hurghada — Official Center', changeFrequency: 'daily', priority: 1.0, media: globalMedia },
    { path: '/services', label: 'Diving Packages, PADI Courses & Snorkeling Trips', changeFrequency: 'daily', priority: 0.9, media: ['/diving.webp'] },
    { path: '/about', label: 'About The Light House Diving Center Hurghada', changeFrequency: 'weekly', priority: 0.85, media: ['/images/hero-bg.jpg'] },
    { path: '/contact', label: 'Contact & Book Diving in Hurghada', changeFrequency: 'weekly', priority: 0.85, media: [] },
    { path: '/media', label: 'Red Sea Diving & Safari Gallery', changeFrequency: 'weekly', priority: 0.8, media: globalMedia },
    { path: '/privacy', label: 'Privacy Policy', changeFrequency: 'monthly', priority: 0.4, media: [] },
    { path: '/terms', label: 'Terms & Conditions', changeFrequency: 'monthly', priority: 0.4, media: [] },
  ];

  staticRoutes.forEach((route, rIdx) => {
    const alternates = buildLanguageAlternates(route.path);
    SUPPORTED_LOCALES.forEach((lang, lIdx) => {
      const sliceOffset = ((rIdx * 4 + lIdx) * 12) % Math.max(1, SITEMAP_MASTER_KEYWORDS.length - 18);
      const mediaPayload = buildRichMedia(route.media, route.label, lang, sliceOffset);
      entries.push({
        url: `${BASE_URL}/${lang}${route.path}`,
        lastModified: STATIC_LAST_MOD,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates,
        ...mediaPayload,
      });
    });
  });

  const seenSlugs = new Set<string>();
  let pageCounter = 0;

  for (const page of sanityData.pages || []) {
    const cleanSlug = sanitizeSlug(page.slug);
    if (!cleanSlug || seenSlugs.has(cleanSlug)) continue;
    seenSlugs.add(cleanSlug);

    const servicePath = `/services/${cleanSlug}`;
    const alternates = buildLanguageAlternates(servicePath);
    const lastModified = page._updatedAt ? new Date(page._updatedAt) : STATIC_LAST_MOD;
    const combinedMedia = [page.mainImageUrl, ...(page.mediaUrls || [])];
    const pageLabel = page.titleEn || cleanSlug;

    SUPPORTED_LOCALES.forEach((lang, lIdx) => {
      const sliceOffset = ((pageCounter * 4 + lIdx) * 14) % Math.max(1, SITEMAP_MASTER_KEYWORDS.length - 18);
      const mediaPayload = buildRichMedia(combinedMedia, pageLabel, lang, sliceOffset);
      entries.push({
        url: `${BASE_URL}/${lang}${servicePath}`,
        lastModified,
        changeFrequency: 'weekly',
        priority: 0.88,
        alternates,
        ...mediaPayload,
      });
    });

    pageCounter += 1;
  }

  return entries;
}

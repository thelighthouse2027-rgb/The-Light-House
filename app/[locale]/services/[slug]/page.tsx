import type { Metadata } from 'next';
import { client } from '@/sanity/lib/client';
import Link from 'next/link';
import Image from 'next/image';
import Script from 'next/script';
import { PortableText } from '@portabletext/react';
import BookingForm from '../../../components/BookingForm';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const SITE_URL = 'https://www.thelighthousee.com';
const DEFAULT_SERVICE_IMAGE = `${SITE_URL}/diving.webp`;
const BRAND_NAME = 'The Light House';
const PROVIDER_ID = `${SITE_URL}/#provider`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const MAPS_URL = 'https://maps.app.goo.gl/gzKJCPirGvcorPrT7';
const SUPPORTED_LOCALES = ['en', 'de', 'fr', 'pl'] as const;
type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];
const LIGHTHOUSE_WHATSAPP = '201289562737';
const SECONDARY_WHATSAPP = '201036930803';
const DEFAULT_VIDEO_UPLOAD_DATE = '2026-12-10T00:00:00+02:00';

const CARD_SURFACE_CLASS =
  'bg-[#090e1a] border border-white/15 rounded-[28px] shadow-lg transition-all duration-500 hover:border-sky-400/50';
const LONG_DESC_BOX_CLASS =
  'bg-[#090e1a] border border-indigo-400/25 rounded-[28px] shadow-lg transition-all duration-500 hover:border-indigo-400/40';
const BTN_PRIMARY_CLASS =
  'px-5 py-2.5 bg-gradient-to-r from-[#0284c7] to-[#2563eb] hover:from-[#0369a1] hover:to-[#1d4ed8] text-white font-extrabold rounded-xl transition-all duration-300 shadow text-sm cursor-pointer hover:scale-[1.02]';
const SECTION_TITLE_CLASS = 'text-xl sm:text-2xl font-extrabold text-start text-white';
const MINOR_TITLE_WORDS = new Set(['and', 'or', 'of', 'the', 'in', 'at', 'to', 'for', 'on', 'with']);

const SIDEBAR_FORM_CLASS =
  'bg-[#090e1a] border border-white/15 rounded-[28px] p-3.5 shadow-xl space-y-2 text-sm text-white [&_form]:space-y-1.5 [&_label]:mb-0.5 [&_label]:text-xs [&_label]:font-bold [&_label]:text-slate-200 [&_span]:text-white [&_span]:font-bold [&_strong]:text-white [&_strong]:font-black [&_input]:py-1.5 [&_input]:px-3 [&_input]:text-sm [&_select]:py-1.5 [&_select]:px-3 [&_select]:text-sm [&_textarea]:py-1 [&_textarea]:px-3 [&_textarea]:text-sm [&_textarea]:min-h-[46px] [&_button[type="submit"]]:py-2 [&_button[type="submit"]]:text-sm [&_button[type="submit"]]:font-extrabold';

type UrlFormatter = (rawUrl: string | undefined, defaultSlug: string) => string;
type PriceResolver = (card: any) => number | null;

function toTitleCase(rawTitle: string): string {
  const clean = String(rawTitle || '').trim();
  if (!clean) return '';
  return clean
    .split(/\s+/)
    .map((word, idx) => {
      const lower = word.toLowerCase();
      if (idx > 0 && MINOR_TITLE_WORDS.has(lower)) return lower;
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(' ');
}

function formatCleanDisplayTitle(rawTitle: string): string {
  const clean = String(rawTitle || '').trim();
  if (!clean) return BRAND_NAME;

  const withoutParentheses = clean.replaceAll(/\([^)]*\)/g, '').trim();
  const beforeColon = withoutParentheses.split(':')[0]?.trim() || withoutParentheses;
  const trimmedLocation = beforeColon
    .replace(/\s+(?:in|at|from)\s+(?:Hurghada|Long Beach Resort|Sahl Hasheesh).*$/i, '')
    .trim();

  const candidate = trimmedLocation.length >= 6 ? trimmedLocation : beforeColon;
  const words = candidate.split(/\s+/).filter(Boolean);
  const compact = words.length > 6 ? words.slice(0, 6).join(' ') : candidate;
  return toTitleCase(compact);
}

function resolveSectionHeading(
  rawSectionTitle: any,
  currentLang: SupportedLocale,
  pageName: string,
  fallbackLabel: string
): string {
  const resolved = resolveLocalizedText(rawSectionTitle, currentLang).trim();
  if (!resolved) return fallbackLabel;

  const normSection = resolved.toLowerCase().replaceAll(/[^a-z0-9\s]/g, '').trim();
  const normPage = String(pageName || '').toLowerCase().replaceAll(/[^a-z0-9\s]/g, '').trim();

  if (!normSection || normSection === normPage || normSection.includes(normPage) || normPage.includes(normSection)) {
    return fallbackLabel;
  }

  return toTitleCase(resolved);
}

const PROFILES = [
  MAPS_URL,
  'https://g.page/r/Ce5BwiKcBEpPEBM/review',
  'https://www.padi.com/dive-center/egypt/the-lighthouse-diving-center/',
  'https://www.cdws.travel/members/safari-boats/hurghada/thelighthouse/7181',
  'https://www.tripadvisor.com/Attraction_Review-g27118717-d34863356-Reviews-The_Light_House_Diving_Center-Hurghada_1_Hurghada_Red_Sea_and_Sinai.html',
  'https://www.facebook.com/profile.php?id=61594850792813',
  'https://www.instagram.com/thelighthouse_hurghada/',
  'https://www.tiktok.com/@thelighthouse_hurghada',
];

const ALT_NAMES = [
  'The Lighthouse', 'The Lighthouse Hurghada', 'The Lighthouse Diving', 'The Lighthouse Diving Center',
  'The Lighthouse Diving Centre', 'The Lighthouse Dive Center', 'The Light House Hurghada',
  'The Light House Diving', 'The Light House Diving Center', 'The Light House Dive Center',
  'The Lighthouse Center', 'The Light House Center', 'Center Lighthouse', 'Dive Center Lighthouse',
  'Diving Center Lighthouse', 'Light diver Hurghada', 'light Hurghada', 'lighthouse',
  'lighthouse diving', 'lighthouse Hurghada', 'Hurghada lighthouse', 'Diving lighthouse',
  'lighthouse diving center', 'the lighthouse diving center', 'the light house diving center',
  'diving center Hurghada lighthouse', 'Dahab lighthouse center',
  'The Light House Tauchbasis Hurghada', 'The Light House Centre de Plongée Hurghada',
  'The Light House Centrum Nurkowe Hurghada',
];

const KW = [
  'lighthouse', 'the lighthouse', 'the light house', 'light Hurghada', 'light diver Hurghada',
  'lighthouse Hurghada', 'Hurghada lighthouse', 'lighthouse diving', 'diving lighthouse',
  'lighthouse diving center', 'the lighthouse diving center', 'the light house diving center',
  'the lighthouse center', 'the light house center', 'dive center lighthouse', 'diving center lighthouse',
  'diving in Hurghada', 'diving Hurghada', 'scuba diving Hurghada', 'diving center',
  'diving center Hurghada', 'best diving center in Hurghada', 'PADI diving center Hurghada',
  'CDWS diving center Hurghada', 'Red Sea diving Hurghada', 'PADI courses Hurghada',
  'PADI Open Water Hurghada', 'PADI Advanced Open Water Hurghada', 'PADI Divemaster Hurghada',
  'daily boat diving Hurghada', 'introductory dive Hurghada', 'house reef diving Hurghada',
  'Long Beach Resort Hurghada diving', 'Sahl Hasheesh diving', 'Dolphin House Hurghada',
  'snorkeling trips Hurghada', 'wreck diving Hurghada', 'SS Thistlegorm wreck diving',
  'Abu Nuhas wreck diving', 'Red Sea sea safari Hurghada',
  'Tauchen in Hurghada', 'Tauchen Hurghada', 'Tauchbasis Hurghada', 'PADI Tauchbasis Hurghada',
  'PADI Tauchkurse Hurghada', 'lighthouse Tauchen Hurghada', 'Long Beach Resort Hurghada Tauchen',
  'Sahl Hasheesh Tauchen', 'Schnuppertauchen Hurghada', 'Dolphin House Hurghada Schnorcheln',
  'plongée à Hurghada', 'plongée Hurghada', 'centre de plongée Hurghada', 'centre PADI Hurghada',
  'cours PADI Hurghada', 'lighthouse plongée Hurghada', 'baptême de plongée Hurghada',
  'nurkowanie w Hurghadzie', 'nurkowanie Hurghada', 'centrum nurkowe Hurghada',
  'centrum nurkowe PADI Hurghada', 'kursy PADI Hurghada', 'lighthouse nurkowanie Hurghada',
  'nurkowanie próbne Hurghada', 'nurkowanie wrakowe Thistlegorm',
];

const WA_LINES = [
  { label: `${BRAND_NAME} WhatsApp`, number: LIGHTHOUSE_WHATSAPP },
  { label: `${BRAND_NAME} Desk`, number: SECONDARY_WHATSAPP },
];

const WA_PATH =
  'M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z';

const SKILL_LEVEL_LABELS: Record<string, string> = {
  certified: 'Certified Divers Only',
  'all-levels': 'All Levels / Beginners Welcome',
  beginner: 'Beginners (No License Needed)',
  snorkelers: 'Snorkelers & Non-Divers',
};

const WaIcon = ({ className = 'w-5 h-5' }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d={WA_PATH} />
  </svg>
);

const normalizeLocale = (locale: string): SupportedLocale =>
  (SUPPORTED_LOCALES as readonly string[]).includes(locale) ? (locale as SupportedLocale) : 'en';

function resolveLocalizedText(value: any, currentLang: SupportedLocale, fallback = ''): string {
  if (!value) return fallback;
  if (typeof value === 'string') return value;
  return value[currentLang] || value.en || fallback;
}

function resolveMultiLangValue(field: any, currentLang: SupportedLocale): any {
  if (!field) return null;
  if (typeof field === 'string' || Array.isArray(field)) return field;
  return field[currentLang] || field.en || null;
}

function parsePrice(raw: unknown, fallback: number): number {
  if (typeof raw === 'number' && Number.isFinite(raw) && raw > 0) return raw;
  if (typeof raw === 'string') {
    const num = Number(raw.replaceAll(/[^0-9.]/g, ''));
    if (Number.isFinite(num) && num > 0) return num;
  }
  return fallback;
}

function formatBoatSchedule(rawDuration: any): string {
  const text = String(rawDuration || '').trim();
  if (!text) return '';
  return text.replaceAll(/08:30\s*[–-]\s*3:00\b/gi, '08:30 – 15:00');
}

function formatSkillLevelLabel(rawLevel: any): string {
  const val = String(rawLevel || '').trim().toLowerCase();
  if (!val) return '';
  return SKILL_LEVEL_LABELS[val] || String(rawLevel);
}

function normalizeKeywords(rawKeywords: any, currentLang: SupportedLocale): string[] {
  const resolved = resolveMultiLangValue(rawKeywords, currentLang);
  if (Array.isArray(resolved)) return resolved.map((k) => String(k).trim()).filter(Boolean);
  if (typeof resolved === 'string' && resolved.trim()) {
    return resolved.split(/[,،]/).map((k) => k.trim()).filter(Boolean);
  }
  return [];
}

function extractSlugFromPath(rawPath: string | undefined | null): string {
  if (!rawPath) return '';
  const withoutQuery = String(rawPath).split('?')[0].split('#')[0].trim();
  const segments = withoutQuery.split('/').filter(Boolean);
  const lastSeg = segments.at(-1) || '';
  if (!lastSeg) return '';
  try {
    return decodeURIComponent(lastSeg).toLowerCase();
  } catch {
    return lastSeg.toLowerCase();
  }
}

function toAbsoluteUrl(rawUrl: string | undefined | null): string | null {
  if (!rawUrl) return null;
  const trimmed = String(rawUrl).trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) return trimmed;
  const cleanPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return `${SITE_URL}${cleanPath}`;
}

function isDirectVideoUrl(url: string): boolean {
  return /\.(mp4|webm|mov|m4v)(\?|$)/i.test(url);
}

function collectPageVideoUrls(sections: any[] | undefined): string[] {
  if (!Array.isArray(sections)) return [];
  const urls = new Set<string>();
  for (const section of sections) {
    const raw = section?.bgVideoUrl || section?.videoUrl;
    const abs = toAbsoluteUrl(raw);
    if (abs && isDirectVideoUrl(abs)) {
      urls.add(abs);
    }
  }
  return Array.from(urls);
}

function extractKeyPoints(content: any, maxPoints = 3): string[] {
  if (!content) return [];
  const rawLines: string[] = [];

  if (Array.isArray(content)) {
    for (const block of content) {
      if (typeof block === 'string') {
        rawLines.push(block);
      } else if (Array.isArray(block?.children)) {
        rawLines.push(block.children.map((c: any) => c?.text || '').join(''));
      }
    }
  } else if (typeof content === 'string') {
    rawLines.push(...content.split(/\n+/));
  }

  const combined = rawLines.join(' ').replaceAll(/\s+/g, ' ').trim();
  if (!combined) return [];

  const sentences = combined
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 12);

  const sourceList = sentences.length > 0 ? sentences : [combined];
  return sourceList.slice(0, maxPoints).map((item) => {
    const words = item.split(/\s+/).filter(Boolean);
    if (words.length <= 14) return item;
    return `${words.slice(0, 14).join(' ')}…`;
  });
}

function makeOffer(price: number, validUntil: string, url: string, name: string, description: string, inStock: boolean) {
  return {
    '@type': 'Offer',
    price,
    priceCurrency: 'EUR',
    priceValidUntil: validUntil,
    availability: inStock ? 'https://schema.org/InStock' : 'https://schema.org/SoldOut',
    url,
    itemOffered: { '@type': 'TouristTrip', name, description },
    seller: { '@id': PROVIDER_ID },
    hasMerchantReturnPolicy: {
      '@type': 'MerchantReturnPolicy',
      applicableCountry: 'EG',
      returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
      merchantReturnDays: 7,
      returnMethod: 'https://schema.org/ReturnByMail',
    },
    shippingDetails: {
      '@type': 'OfferShippingDetails',
      shippingRate: { '@type': 'MonetaryAmount', value: 0, currency: 'EUR' },
      shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'EG' },
      deliveryTime: {
        '@type': 'ShippingDeliveryTime',
        handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
      },
    },
  };
}

function makeProvider(lang: SupportedLocale) {
  return {
    '@type': 'SportsActivityLocation',
    '@id': PROVIDER_ID,
    name: BRAND_NAME,
    alternateName: ALT_NAMES,
    description:
      'Diving in Hurghada at The Lighthouse (Hurghada lighthouse / lighthouse diving / light Hurghada / The Lighthouse Center) — Official PADI (#7181) & CDWS (#101289) certified diving center at Long Beach Resort, Sahl Hasheesh Road, Hurghada, Red Sea, Egypt.',
    url: `${SITE_URL}/${lang}`,
    logo: `${SITE_URL}/logo.png`,
    image: [DEFAULT_SERVICE_IMAGE, `${SITE_URL}/images/hero-bg.jpg`],
    telephone: `+${LIGHTHOUSE_WHATSAPP}`,
    email: 'thelighthouse2027@gmail.com',
    priceRange: '€€',
    paymentAccepted: 'Cash, Credit Card, Debit Card, NFC Mobile Payment',
    currenciesAccepted: 'EUR, USD, EGP',
    hasMap: MAPS_URL,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Long Beach Resort, Sahl Hasheesh Road',
      addressLocality: 'Hurghada',
      addressRegion: 'Red Sea Governorate',
      postalCode: '84511',
      addressCountry: 'EG',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 27.0831464, longitude: 33.8600943 },
    openingHoursSpecification: [{
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '08:00',
      closes: '17:00',
    }],
    aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '182', bestRating: '5' },
    contactPoint: [
      { '@type': 'ContactPoint', telephone: `+${LIGHTHOUSE_WHATSAPP}`, contactType: 'customer service', availableLanguage: ['English', 'German', 'French', 'Polish', 'Arabic'] },
      { '@type': 'ContactPoint', telephone: `+${SECONDARY_WHATSAPP}`, contactType: 'reservations', url: `https://wa.me/${SECONDARY_WHATSAPP}`, availableLanguage: ['English', 'German', 'French', 'Polish', 'Arabic'] },
    ],
    hasCredential: [
      { '@type': 'EducationalOccupationalCredential', credentialCategory: 'Diving Center Accreditation', name: 'PADI Dive Center #7181', identifier: '7181', recognizedBy: { '@type': 'Organization', name: 'PADI', url: 'https://www.padi.com/dive-center/egypt/the-lighthouse-diving-center/' } },
      { '@type': 'EducationalOccupationalCredential', credentialCategory: 'Marine & Diving Safety Accreditation', name: 'CDWS Accredited Center (#101289 / #7181)', identifier: '101289', recognizedBy: { '@type': 'Organization', name: 'CDWS', url: 'https://www.cdws.travel/members/safari-boats/hurghada/thelighthouse/7181' } },
    ],
    areaServed: ['Hurghada, Red Sea, Egypt', 'Long Beach Resort, Hurghada, Egypt', 'Sahl Hasheesh, Hurghada, Egypt', 'Makadi Bay, Hurghada, Egypt'].map((name) => ({ '@type': 'Place', name })),
    knowsAbout: KW,
    sameAs: PROFILES,
  };
}

async function getFlexiblePage(slug: string, locale: string) {
  const cleanSlug = decodeURIComponent(slug).trim();
  const currentLang = normalizeLocale(locale);

  const query = `{
    "page": *[_type == "flexiblePage" && lower(slug.current) == lower($cleanSlug) && isActive != false][0]{
      "name": pageTitle,
      "slug": slug.current,
      isActive,
      pageCategory,
      shortDescription,
      basePriceEur,
      includedInPrice,
      notIncludedInPrice,
      pricingDetails,
      capacityOps,
      whatsappMarketing,
      "mainCoverImageUrl": mainCoverImage.asset->url,
      "metaTitle": seo.metaTitle[$currentLang],
      "metaDescription": seo.metaDescription[$currentLang],
      targetKeywords,
      geoFacts,
      "faqs": faqs[]{
        "question": coalesce(question[$currentLang], question.en),
        "answer": coalesce(answer[$currentLang], answer.en)
      },
      sections[]{
        _key,
        _type,
        badge,
        title,
        subtitle,
        description,
        "imageUrl": image.asset->url,
        "bgImageUrl": bgImage.asset->url,
        "bgVideoUrl": coalesce(bgVideoUrl, video.asset->url, bgVideo.asset->url, file.asset->url, videoUrl, bgVideoFile.asset->url),
        layoutDirection,
        mediaType,
        ctaText,
        ctaUrl,
        sectionTitle,
        slides[]{ _key, "imageUrl": image.asset->url, caption, slideUrl },
        cards[]{
          _key,
          "linkedPrice": linkedTrip->basePriceEur,
          "linkedSlug": linkedTrip->slug.current,
          "linkedTitle": linkedTrip->pageTitle,
          cardTitle,
          cardDesc,
          "cardImageUrl": cardImage.asset->url,
          priceText,
          "badgeText": badgeText[$currentLang],
          badgeEmoji,
          "locationText": locationText[$currentLang],
          locationMapUrl,
          servicePrice,
          serviceSlug,
          features[]{ _key, "featureText": featureText[$currentLang], emoji },
          cardCtaText,
          cardCtaUrl,
          showAiGuide,
          showWhatsApp,
          whatsappNumber,
          hasMiniSlider,
          "miniSliderUrls": miniSliderImages[].asset->url
        },
        formTitle,
        defaultAdultPrice,
        defaultChildPrice,
        htmlCode,
        pages[]->{
          "title": pageTitle,
          "slug": slug.current,
          "imageUrl": coalesce(
            mainCoverImage.asset->url,
            sections[_type == "heroSection"][0].image.asset->url,
            sections[_type == "heroSection"][0].bgImage.asset->url,
            sections[_type == "splitSection"][0].image.asset->url,
            sections[_type == "splitSection"][0].bgImage.asset->url
          )
        }
      }
    },
    "livePrices": *[_type == "flexiblePage" && isActive != false && defined(basePriceEur) && basePriceEur > 0]{
      "slug": lower(slug.current),
      "price": basePriceEur
    }
  }`;

  const res = await client.fetch(
    query,
    { cleanSlug, currentLang },
    { cache: 'no-store', next: { revalidate: 0 } }
  );

  if (!res?.page) return null;
  return {
    ...res.page,
    livePrices: Array.isArray(res.livePrices) ? res.livePrices : [],
  };
}

function buildRouteInfo(locale: string, slug: string, pageData: any) {
  const currentLang = normalizeLocale(locale);
  const safeSlug = encodeURIComponent(decodeURIComponent(slug).trim());
  const pageName = resolveLocalizedText(pageData?.name, currentLang, BRAND_NAME);
  const canonicalUrl = `${SITE_URL}/${currentLang}/services/${safeSlug}`;
  const mainImage = pageData?.mainCoverImageUrl || DEFAULT_SERVICE_IMAGE;
  return { currentLang, safeSlug, pageName, canonicalUrl, mainImage };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const pageData = await getFlexiblePage(slug, locale);
  const { currentLang, safeSlug, pageName, canonicalUrl, mainImage } = buildRouteInfo(locale, slug, pageData);

  const metaDescription =
    pageData?.metaDescription ||
    `Diving in Hurghada — Explore ${pageName} with ${BRAND_NAME} (The Lighthouse / Hurghada lighthouse / lighthouse diving / The Lighthouse Center) at Long Beach Resort, Sahl Hasheesh Road, Hurghada (PADI #7181 & CDWS #101289).`;
  const isIndexable = Boolean(pageData);
  const pageKeywords = normalizeKeywords(pageData?.targetKeywords, currentLang);
  const resolvedKeywords = pageKeywords.length > 0 ? Array.from(new Set([...pageKeywords, ...KW])) : KW;

  return {
    title: pageData?.metaTitle || `${pageName} | ${BRAND_NAME}, Hurghada Lighthouse & Dive Center Lighthouse`,
    description: metaDescription,
    keywords: resolvedKeywords,
    robots: {
      index: isIndexable,
      follow: true,
      nocache: false,
      googleBot: {
        index: isIndexable,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${SITE_URL}/en/services/${safeSlug}`,
        de: `${SITE_URL}/de/services/${safeSlug}`,
        fr: `${SITE_URL}/fr/services/${safeSlug}`,
        pl: `${SITE_URL}/pl/services/${safeSlug}`,
        'x-default': `${SITE_URL}/en/services/${safeSlug}`,
      },
    },
    openGraph: {
      title: pageData?.metaTitle || pageName,
      description: metaDescription,
      url: canonicalUrl,
      siteName: `${BRAND_NAME} Diving Center Hurghada`,
      images: [{ url: mainImage, width: 1200, height: 630, alt: `${pageName} - ${BRAND_NAME} Hurghada` }],
      locale: currentLang,
      type: pageData?.pageCategory === 'articles' ? 'article' : 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: pageData?.metaTitle || pageName,
      description: metaDescription,
      images: [mainImage],
    },
  };
}

const portableTextComponents = {
  list: {
    bullet: ({ children }: any) => <ul className="space-y-2.5 my-3 text-slate-200 text-[15px] sm:text-base">{children}</ul>,
    number: ({ children }: any) => <ol className="list-decimal pl-5 space-y-2.5 my-3 text-slate-200 text-[15px] sm:text-base">{children}</ol>,
  },
  listItem: {
    bullet: ({ children }: any) => (
      <li className="flex items-start gap-2.5 text-slate-100 leading-relaxed">
        <span className="text-sky-400 font-extrabold mt-1 shrink-0">●</span>
        <span className="flex-1">{children}</span>
      </li>
    ),
    number: ({ children }: any) => <li className="leading-relaxed">{children}</li>,
  },
  block: {
    h2: ({ children }: any) => <h2 className="text-lg sm:text-xl font-extrabold text-white mt-5 mb-2">{children}</h2>,
    h3: ({ children }: any) => <h3 className="text-sm sm:text-base uppercase tracking-wider font-extrabold text-sky-300 mt-4 mb-2">{children}</h3>,
    normal: ({ children }: any) => <p className="mb-2.5 leading-relaxed text-slate-200 text-[15px] sm:text-base">{children}</p>,
  },
  marks: {
    link: ({ value, children }: any) => {
      const href = value?.href || '#';
      const linkTitle = typeof children === 'string' ? children : 'External Link';
      return (
        <Link href={href} title={linkTitle} aria-label={linkTitle} className="text-sky-400 hover:underline font-bold">
          {children}
        </Link>
      );
    },
  },
};

function RichOrPlainText({ content }: { content: any }) {
  if (!content) return null;
  if (Array.isArray(content)) {
    return <PortableText value={content} components={portableTextComponents} />;
  }
  return <p className="m-0 text-[15px] sm:text-base leading-relaxed">{String(content)}</p>;
}

function MediaFrame({
  imageUrl,
  videoUrl,
  alt,
  title,
  sizes,
  wrapperClass,
  priority = false,
  blendMode = 'none',
}: {
  imageUrl?: string;
  videoUrl?: string;
  alt: string;
  title: string;
  sizes: string;
  wrapperClass: string;
  priority?: boolean;
  blendMode?: 'none' | 'cardBleed' | 'tripBlend';
}) {
  const renderOverlays = () => {
    if (blendMode === 'cardBleed') {
      return (
        <>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#090e1a]/30 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-[#090e1a]/45 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-[#090e1a]/45 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#090e1a] via-[#090e1a]/70 to-transparent" />
        </>
      );
    }
    if (blendMode === 'tripBlend') {
      return (
        <>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-[#090e1a]/35 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-[#090e1a]/50 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#090e1a]/50 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#090e1a] via-[#090e1a]/75 to-transparent" />
        </>
      );
    }
    return null;
  };

  if (videoUrl) {
    return (
      <div className={wrapperClass}>
        <video src={videoUrl} autoPlay loop muted playsInline className="w-full h-full object-cover" />
        {renderOverlays()}
      </div>
    );
  }
  if (imageUrl) {
    return (
      <div className={wrapperClass}>
        <Image
          src={imageUrl}
          alt={alt}
          title={title}
          fill
          priority={priority}
          loading={priority ? 'eager' : undefined}
          fetchPriority={priority ? 'high' : undefined}
          sizes={sizes}
          className="object-cover brightness-105 contrast-105 group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        {renderOverlays()}
      </div>
    );
  }
  return null;
}

function PrimaryCtaLink({ href, label, className = '' }: { href: string; label: string; className?: string }) {
  return (
    <Link href={href} title={label} aria-label={label} className={`${BTN_PRIMARY_CLASS} ${className}`.trim()}>
      <span>{label}</span>
    </Link>
  );
}

function getBackText(locale: string): string {
  if (locale === 'ar') return 'العودة للرئيسية';
  if (locale === 'de') return 'Zurück zur Startseite';
  if (locale === 'fr') return "Retour à l'accueil";
  return 'Back to Home';
}

function getWhatsappText(locale: string): string {
  if (locale === 'de') return 'Über WhatsApp buchen';
  if (locale === 'fr') return 'Réserver via WhatsApp';
  if (locale === 'pl') return 'Zarezerwuj przez WhatsApp';
  return 'Book via WhatsApp';
}

function buildGraphItems(params: {
  currentLang: SupportedLocale;
  pageData: any;
  pageName: string;
  canonicalPageUrl: string;
  mainImage: string;
  plainShortDescription: string;
  durationFact: string | null;
  departureFact: string | null;
  pageKeywords: string[];
  numericPrice: number;
  priceValidUntil: string;
  remainingSeats: number | null;
  formatUrl: UrlFormatter;
  resolveCardLivePrice: PriceResolver;
}) {
  const {
    currentLang,
    pageData,
    pageName,
    canonicalPageUrl,
    mainImage,
    plainShortDescription,
    durationFact,
    departureFact,
    pageKeywords,
    numericPrice,
    priceValidUntil,
    remainingSeats,
    formatUrl,
    resolveCardLivePrice,
  } = params;

  const cardsSection = pageData.sections?.find((s: any) => s._type === 'gridCardsSection');
  const schemaItems =
    cardsSection?.cards?.map((card: any, idx: number) => {
      const cardTitle = resolveLocalizedText(card.linkedTitle, currentLang) || resolveLocalizedText(card.cardTitle, currentLang, pageName);
      const liveCardPrice = resolveCardLivePrice(card);
      const parsedCardPrice = parsePrice(liveCardPrice ?? card.servicePrice ?? pageData.basePriceEur ?? card.priceText, numericPrice);
      const cardUrl = formatUrl(resolveLocalizedText(card.cardCtaUrl, currentLang), card.linkedSlug || card.serviceSlug || '');
      const cardImg = card.cardImageUrl || mainImage;
      const fullCardUrl = `${SITE_URL}${cardUrl}`;
      const cardDescText = typeof card.cardDesc === 'string' ? card.cardDesc : `${cardTitle} with ${BRAND_NAME} in Hurghada, Red Sea.`;

      return {
        '@type': 'ListItem',
        position: idx + 1,
        url: fullCardUrl,
        item: {
          '@type': ['TouristTrip', 'Product'],
          name: cardTitle,
          description: cardDescText,
          image: [cardImg],
          url: fullCardUrl,
          inLanguage: currentLang,
          offers: makeOffer(parsedCardPrice, priceValidUntil, fullCardUrl, cardTitle, cardDescText, true),
          provider: { '@id': PROVIDER_ID },
        },
      };
    }) || [];

  const isArticlePage = pageData.pageCategory === 'articles';
  const primaryEntity = isArticlePage
    ? {
        '@type': 'Article',
        '@id': `${canonicalPageUrl}#article`,
        headline: pageName,
        description: plainShortDescription,
        image: [mainImage],
        url: canonicalPageUrl,
        inLanguage: currentLang,
        author: { '@id': PROVIDER_ID },
        publisher: { '@id': PROVIDER_ID },
        ...(pageKeywords.length > 0 ? { keywords: pageKeywords.join(', ') } : {}),
      }
    : {
        '@type': ['TouristTrip', 'Product'],
        '@id': `${canonicalPageUrl}#service`,
        name: pageName,
        description: plainShortDescription,
        image: [mainImage],
        url: canonicalPageUrl,
        inLanguage: currentLang,
        ...(durationFact ? { duration: durationFact } : {}),
        ...(departureFact ? { itinerary: { '@type': 'Place', name: departureFact } } : {}),
        offers: makeOffer(
          numericPrice,
          priceValidUntil,
          canonicalPageUrl,
          pageName,
          plainShortDescription,
          remainingSeats === null || remainingSeats > 0
        ),
        provider: { '@id': PROVIDER_ID },
      };

  const graphItems: any[] = [
    makeProvider(currentLang),
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalPageUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: BRAND_NAME, item: `${SITE_URL}/${currentLang}` },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/${currentLang}/services` },
        { '@type': 'ListItem', position: 3, name: pageName, item: canonicalPageUrl },
      ],
    },
    primaryEntity,
    {
      '@type': 'WebPage',
      '@id': `${canonicalPageUrl}#webpage`,
      url: canonicalPageUrl,
      name: `${pageName} | ${BRAND_NAME} Hurghada`,
      description: plainShortDescription,
      inLanguage: currentLang,
      isPartOf: { '@type': 'WebSite', '@id': WEBSITE_ID, url: SITE_URL, name: BRAND_NAME },
      about: { '@id': primaryEntity['@id'] },
      breadcrumb: { '@id': `${canonicalPageUrl}#breadcrumb` },
    },
  ];

  const pageVideoUrls = collectPageVideoUrls(pageData.sections);
  const videoThumbnail = toAbsoluteUrl(mainImage) || DEFAULT_SERVICE_IMAGE;
  pageVideoUrls.forEach((videoUrl, vIdx) => {
    graphItems.push({
      '@type': 'VideoObject',
      '@id': `${canonicalPageUrl}#video-${vIdx + 1}`,
      name: `${pageName} — ${BRAND_NAME} Hurghada`,
      description: `${plainShortDescription} (${BRAND_NAME} at Long Beach Resort, Hurghada, Red Sea — PADI #7181 & CDWS #101289).`,
      thumbnailUrl: [videoThumbnail],
      uploadDate: DEFAULT_VIDEO_UPLOAD_DATE,
      contentUrl: videoUrl,
      embedUrl: canonicalPageUrl,
      inLanguage: currentLang,
      publisher: { '@id': PROVIDER_ID },
    });
  });

  const validFaqs = Array.isArray(pageData.faqs)
    ? pageData.faqs.filter((item: any) => item?.question && item?.answer)
    : [];

  if (validFaqs.length > 0) {
    graphItems.push({
      '@type': 'FAQPage',
      '@id': `${canonicalPageUrl}#faq`,
      inLanguage: currentLang,
      mainEntity: validFaqs.map((faq: any) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    });
  }

  if (schemaItems.length > 0) {
    graphItems.push({
      '@type': 'ItemList',
      '@id': `${canonicalPageUrl}#packages`,
      name: `${pageName} Packages`,
      numberOfItems: schemaItems.length,
      itemListElement: schemaItems,
    });
  }

  return { graphItems, validFaqs, cardsSection };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const pageData = await getFlexiblePage(slug, locale);

  if (!pageData) {
    return (
      <main className="min-h-screen pt-40 text-center text-white bg-black">
        <h1 className="text-3xl font-bold mb-4">Service Not Found</h1>
        <p className="text-slate-400 mb-6">Could not find service with slug: {slug}</p>
        <Link href={`/${locale}`} title="Back to Home" aria-label="Back to Home" className="text-sky-400 underline">
          Back to Home
        </Link>
      </main>
    );
  }

  const { currentLang, pageName, canonicalUrl: canonicalPageUrl } = buildRouteInfo(locale, slug, pageData);
  const mainImage = pageData.mainCoverImageUrl || DEFAULT_SERVICE_IMAGE;
  const displayHeading = formatCleanDisplayTitle(pageName);
  const backText = getBackText(locale);
  const aiGuideText = 'Ask AI Guide';
  const whatsappText = getWhatsappText(locale);

  const priceMap = new Map<string, number>();
  for (const item of pageData.livePrices || []) {
    if (item?.slug && typeof item?.price === 'number' && item.price > 0) {
      priceMap.set(String(item.slug).trim().toLowerCase(), item.price);
    }
  }

  const resolveCardLivePrice: PriceResolver = (card: any) => {
    if (typeof card?.linkedPrice === 'number' && card.linkedPrice > 0) return card.linkedPrice;
    const candidates = [
      card?.linkedSlug,
      card?.serviceSlug,
      extractSlugFromPath(resolveLocalizedText(card?.cardCtaUrl, currentLang)),
      extractSlugFromPath(card?.cardCtaUrl?.en),
    ]
      .map((s) => String(s || '').trim().toLowerCase())
      .filter(Boolean);

    for (const candidate of candidates) {
      const found = priceMap.get(candidate);
      if (typeof found === 'number' && found > 0) return found;
    }
    return null;
  };

  const formatUrl: UrlFormatter = (rawUrl, defaultSlug) => {
    const target = rawUrl || defaultSlug;
    if (!target) return `/${currentLang}`;
    if (target.startsWith('http') || target.startsWith('#')) return target;
    const cleanPath = target.startsWith('/') ? target : `/${target}`;
    if (cleanPath.startsWith(`/${currentLang}/`)) return cleanPath;
    return `/${currentLang}${cleanPath}`;
  };

  const mainSections =
    pageData.sections?.filter((s: any) => s._type !== 'bookingFormSection' && s._type !== 'internalLinksSection') || [];
  const internalLinksSection = pageData.sections?.find((s: any) => s._type === 'internalLinksSection');
  const bookingSection = pageData.sections?.find((s: any) => s._type === 'bookingFormSection');
  const formTitleText = resolveLocalizedText(bookingSection?.formTitle, currentLang) || null;
  const hasHeroImage = mainSections.some(
    (s: any) => s._type === 'heroSection' && (s.imageUrl || s.bgImageUrl)
  );

  const basePriceEur =
    typeof pageData.basePriceEur === 'number' && pageData.basePriceEur > 0 ? pageData.basePriceEur : null;

  const vessel = pageData.capacityOps?.vessel;
  const maxCap = pageData.capacityOps?.maxCapacity;
  const bookedCap = pageData.capacityOps?.bookedCapacity ?? 0;
  const remainingSeats = typeof maxCap === 'number' ? Math.max(0, maxCap - bookedCap) : null;
  const utilizationPct =
    typeof maxCap === 'number' && maxCap > 0 ? Math.min(100, Math.round((bookedCap / maxCap) * 100)) : null;

  const shortDescContent = resolveMultiLangValue(pageData.shortDescription, currentLang);
  const plainShortDescription =
    typeof shortDescContent === 'string'
      ? shortDescContent
      : `${pageName} package with ${BRAND_NAME} (The Lighthouse Hurghada) in Hurghada, Red Sea.`;

  const includedContent = resolveMultiLangValue(pageData.includedInPrice, currentLang);
  const notIncludedContent = resolveMultiLangValue(pageData.notIncludedInPrice, currentLang);
  const pricingDetailsContent = resolveMultiLangValue(pageData.pricingDetails, currentLang);

  const rawDurationFact = resolveMultiLangValue(pageData.geoFacts?.duration, currentLang);
  const durationFact = rawDurationFact ? formatBoatSchedule(rawDurationFact) : null;
  const divesCountFact = resolveMultiLangValue(pageData.geoFacts?.divesCount, currentLang);
  const departureFact = resolveMultiLangValue(pageData.geoFacts?.departurePoint, currentLang);
  const skillLevelFact = formatSkillLevelLabel(pageData.geoFacts?.skillLevel);
  const pageKeywords = normalizeKeywords(pageData?.targetKeywords, currentLang);

  const hasQuickFacts = Boolean(durationFact || divesCountFact || departureFact || skillLevelFact || vessel || remainingSeats !== null);
  const hasPricingBreakdown = Boolean(includedContent || notIncludedContent || pricingDetailsContent);

  const numericPrice = parsePrice(basePriceEur ?? bookingSection?.defaultAdultPrice, 0);
  const priceValidUntil = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const { graphItems, validFaqs, cardsSection } = buildGraphItems({
    currentLang,
    pageData,
    pageName,
    canonicalPageUrl,
    mainImage,
    plainShortDescription,
    durationFact,
    departureFact,
    pageKeywords,
    numericPrice,
    priceValidUntil,
    remainingSeats,
    formatUrl,
    resolveCardLivePrice,
  });

  const useWideCardsLayout = Boolean(cardsSection) && !bookingSection;
  const layoutColsClass = bookingSection && !useWideCardsLayout ? 'lg:grid-cols-12' : '';
  const mainColClass = bookingSection && !useWideCardsLayout ? 'lg:col-span-8' : 'w-full';

  return (
    <main className="min-h-screen pt-28 pb-20 px-4 sm:px-6 max-w-7xl mx-auto text-white bg-black relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graphItems }) }}
      />

      <div className="mb-4 flex items-center justify-between">
        <Link
          href={`/${currentLang}`}
          title={backText}
          aria-label={backText}
          className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-xs sm:text-sm font-bold"
        >
          <svg className="w-4 h-4 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M15 19l-7-7 7-7" />
          </svg>
          <span>{backText}</span>
        </Link>
      </div>

      <header className="mb-6 text-center space-y-2.5 max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight tracking-tight">
          {displayHeading}
        </h1>

        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-slate-300">
          <span className="inline-flex items-center gap-1 font-extrabold text-white">
            <span className="text-sky-400">★ 4.9</span>
            <span className="text-slate-400 font-bold">(182)</span>
          </span>
          <span className="text-slate-600">•</span>
          <span className="text-sky-300 font-extrabold">PADI #7181</span>
          <span className="text-slate-600">•</span>
          <span className="font-bold">Long Beach, Hurghada</span>
        </div>
      </header>

      <div className="group mb-8 rounded-[28px] overflow-hidden border border-white/15 bg-[#090e1a] shadow-[0_14px_34px_rgba(2,6,23,0.75)] transition-all duration-500 hover:border-sky-400/50">
        <MediaFrame
          imageUrl={pageData.mainCoverImageUrl}
          alt={`${displayHeading} - ${BRAND_NAME} Hurghada`}
          title={displayHeading}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1200px"
          priority
          blendMode="tripBlend"
          wrapperClass="relative w-full h-[240px] sm:h-[360px] md:h-[440px] overflow-hidden"
        />
      </div>

      <div className={`grid grid-cols-1 ${layoutColsClass} gap-8 items-start`}>
        <div className={`${mainColClass} space-y-8`}>
          {mainSections.length > 0 && (
            <div className="space-y-8">
              {renderSections(
                mainSections,
                currentLang,
                formatUrl,
                pageName,
                aiGuideText,
                whatsappText,
                basePriceEur,
                resolveCardLivePrice,
                hasHeroImage
              )}
            </div>
          )}

          {hasPricingBreakdown &&
            renderPricingBreakdown(includedContent, notIncludedContent, pricingDetailsContent, currentLang)}

          {renderFaqSection(validFaqs)}

          <div className="space-y-6 pt-2">
            {shortDescContent && (
              <section className={`${LONG_DESC_BOX_CLASS} p-6 sm:p-7 space-y-3`}>
                <h2 className="text-lg sm:text-xl font-extrabold text-indigo-200">Overview</h2>
                <div className="text-slate-100 text-[15px] sm:text-base leading-relaxed">
                  <RichOrPlainText content={shortDescContent} />
                </div>
              </section>
            )}

            <section className={`${LONG_DESC_BOX_CLASS} p-6 sm:p-7 space-y-3`}>
              <h2 className="text-lg sm:text-xl font-extrabold text-indigo-200">Highlights</h2>
              <p className="text-slate-100 text-[15px] sm:text-base leading-relaxed">
                Guided Red Sea sessions with {BRAND_NAME} at Long Beach Resort, Hurghada under PADI (#7181) and CDWS (#101289) safety standards, featuring small-group guidance, well-maintained equipment, and direct resort beach &amp; boat access.
              </p>
            </section>

            {hasQuickFacts && (
              <section className={`${CARD_SURFACE_CLASS} p-6 sm:p-7 space-y-4`}>
                <h2 className="text-lg sm:text-xl font-extrabold text-white">About this activity</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {durationFact && <QuickFactItem title="Duration & Boat Schedule" value={String(durationFact)} />}
                  {divesCountFact && <QuickFactItem title="Guided Dives" value={String(divesCountFact)} />}
                  {skillLevelFact && <QuickFactItem title="Certification Level" value={skillLevelFact} />}
                  {departureFact && <QuickFactItem title="Pickup & Departure" value={String(departureFact)} />}
                  {vessel && <QuickFactItem title="Dive Boat" value={vessel} />}
                  {remainingSeats !== null && (
                    <QuickFactItem
                      title="Availability"
                      value={
                        remainingSeats <= 0
                          ? 'Fully Booked'
                          : `${remainingSeats} seats open${typeof maxCap === 'number' && utilizationPct !== null ? ` (${bookedCap}/${maxCap})` : ''}`
                      }
                    />
                  )}
                </div>
              </section>
            )}
          </div>
        </div>

        {bookingSection && !useWideCardsLayout && (
          <aside id="booking" className="lg:col-span-4 lg:sticky lg:top-20 scroll-mt-20">
            <div className={SIDEBAR_FORM_CLASS}>
              {basePriceEur && (
                <div className="flex items-center justify-between bg-sky-950/50 border border-sky-400/35 rounded-xl px-3 py-2">
                  <div>
                    <div className="text-xs uppercase tracking-wider font-extrabold text-white">
                      Total cost
                    </div>
                    <div className="flex items-baseline gap-1.5 mt-0.5">
                      <span className="text-2xl sm:text-3xl font-black text-white">€{basePriceEur}</span>
                      <span className="text-xs font-extrabold text-white">/ person</span>
                    </div>
                  </div>
                  <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-sky-500/20 text-white border border-sky-400/40">
                    Direct Rate
                  </span>
                </div>
              )}

              <BookingForm
                adultPrice={basePriceEur ?? bookingSection.defaultAdultPrice ?? 0}
                childPrice={basePriceEur ?? bookingSection.defaultChildPrice ?? 0}
                locale={currentLang}
                serviceName={pageName}
                formTitle={formTitleText}
              />
            </div>
          </aside>
        )}
      </div>

      {internalLinksSection && (
        <div className="mt-12">
          {renderSingleSection(
            internalLinksSection,
            currentLang,
            formatUrl,
            0,
            pageName,
            aiGuideText,
            whatsappText,
            basePriceEur,
            resolveCardLivePrice,
            false
          )}
        </div>
      )}

      <Script id="ai-trigger-script" strategy="afterInteractive">
        {`
          if (typeof window !== 'undefined') {
            document.addEventListener('click', function(e) {
              const triggerAi = e.target.closest('[data-ai-trigger]');
              if (triggerAi) {
                const chatBtn = document.getElementById('my-chat-button');
                if (chatBtn) chatBtn.click();
              }
            });
          }
        `}
      </Script>
    </main>
  );
}

function QuickFactItem({ title, value }: { title: string; value: string }) {
  return (
    <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-black border border-white/15 transition-colors hover:border-sky-400/45">
      <div className="w-8 h-8 rounded-full bg-sky-500/15 border border-sky-400/35 flex items-center justify-center text-sky-400 shrink-0 text-xs font-extrabold">
        ●
      </div>
      <div>
        <div className="font-extrabold text-white text-sm sm:text-[15px]">{title}</div>
        <div className="text-slate-300 text-xs sm:text-sm mt-0.5 font-medium">{value}</div>
      </div>
    </div>
  );
}

function renderFaqSection(faqs: { question: string; answer: string }[]) {
  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="pt-2 space-y-3">
      <h2 className="text-xl sm:text-2xl font-extrabold text-white">Frequently Asked Questions</h2>
      <div className="space-y-2.5">
        {faqs.map((item) => (
          <details key={item.question} className={`group ${CARD_SURFACE_CLASS} rounded-xl p-4`}>
            <summary className="font-extrabold text-white cursor-pointer list-none flex items-center justify-between gap-3 text-[15px] sm:text-base">
              <span>{item.question}</span>
              <span className="text-sky-400 text-base transition-transform duration-300 group-open:rotate-45">+</span>
            </summary>
            <p className="mt-2.5 text-slate-300 text-sm sm:text-[15px] leading-relaxed">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function extractItems(content: any): string[] {
  if (!content) return [];
  if (Array.isArray(content)) {
    return content
      .flatMap((block: any) =>
        typeof block === 'string'
          ? [block]
          : block?.children
          ? [block.children.map((c: any) => c.text).join('')]
          : []
      )
      .filter(Boolean);
  }
  if (typeof content === 'string') {
    return content.split('\n').map((s) => s.trim().replace(/^[•\-*]\s*/, '')).filter(Boolean);
  }
  return [];
}

function renderPricingBreakdown(includedContent: any, notIncludedContent: any, pricingDetailsContent: any, locale: string) {
  const incTitle = locale === 'de' ? 'Inbegriffen' : locale === 'fr' ? 'Inclus' : locale === 'pl' ? 'W cenie' : 'Included in Price';
  const excludedTitle = 'Excluded';
  const detailsTitle = locale === 'de' ? 'Wichtige Informationen' : locale === 'fr' ? 'Informations importantes' : locale === 'pl' ? 'Ważne informacje' : 'Important Information';

  const includedItems = extractItems(includedContent);
  const notIncludedItems = extractItems(notIncludedContent);

  return (
    <div className="space-y-6 border-t border-white/10 pt-6">
      {includedItems.length > 0 && (
        <div className={`${CARD_SURFACE_CLASS} border-sky-500/25 p-5 sm:p-6 space-y-3`}>
          <h2 className="text-base sm:text-lg font-extrabold text-sky-300">{incTitle}</h2>
          <div className="space-y-2.5">
            {includedItems.map((item) => (
              <div key={item} className="flex items-start gap-3 text-slate-100 text-[15px] sm:text-base leading-relaxed">
                <span className="w-5 h-5 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-300 flex items-center justify-center text-[10px] font-extrabold mt-1 shrink-0">
                  ●
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {notIncludedItems.length > 0 && (
        <div className="bg-[#090e1a] border border-red-500/25 rounded-[28px] p-5 sm:p-6 space-y-3 shadow-lg transition-all duration-500 hover:border-red-400/45">
          <h2 className="text-base sm:text-lg font-extrabold text-red-400">{excludedTitle}</h2>
          <div className="space-y-2.5">
            {notIncludedItems.map((item) => (
              <div key={item} className="flex items-start gap-3 text-slate-300 text-[15px] sm:text-base leading-relaxed">
                <span className="w-5 h-5 rounded-full bg-red-950/80 border border-red-500/50 text-red-400 flex items-center justify-center text-[11px] font-extrabold mt-1 shrink-0">
                  ✕
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {pricingDetailsContent && (
        <div className={`${CARD_SURFACE_CLASS} border-sky-500/25 p-5 sm:p-6 space-y-2`}>
          <h2 className="text-base sm:text-lg font-extrabold text-sky-300">{detailsTitle}</h2>
          <div className="text-slate-200 text-[15px] sm:text-base leading-relaxed">
            <RichOrPlainText content={pricingDetailsContent} />
          </div>
        </div>
      )}
    </div>
  );
}

function renderSections(
  sections: any[],
  currentLang: SupportedLocale,
  formatUrl: UrlFormatter,
  pageName: string,
  aiGuideText: string,
  whatsappText: string,
  basePriceEur: number | null,
  resolveCardLivePrice: PriceResolver,
  hasHeroImage: boolean
) {
  return sections.map((section: any, index: number) =>
    renderSingleSection(
      section,
      currentLang,
      formatUrl,
      index,
      pageName,
      aiGuideText,
      whatsappText,
      basePriceEur,
      resolveCardLivePrice,
      hasHeroImage
    )
  );
}

function renderCardActions(
  modalId: string,
  cardBtnUrl: string,
  cardBtnText: string,
  hasCta: boolean,
  showAi: boolean,
  showWa: boolean,
  aiGuideText: string,
  whatsappText: string
) {
  const waBtn = (
    <label
      htmlFor={modalId}
      title={whatsappText}
      className={
        hasCta
          ? 'w-10 h-10 flex-shrink-0 bg-[#22c55e] hover:bg-[#16a34a] text-white rounded-xl transition-all flex items-center justify-center shadow cursor-pointer'
          : 'w-full py-2.5 px-3 bg-[#22c55e] hover:bg-[#16a34a] text-slate-950 font-extrabold rounded-xl transition-all text-center shadow text-sm flex items-center justify-center gap-1.5 cursor-pointer'
      }
    >
      <WaIcon className={hasCta ? 'w-5 h-5' : 'w-4 h-4'} />
      {!hasCta && <span className="truncate">{whatsappText}</span>}
    </label>
  );

  const ctaLink = hasCta && (
    <Link
      href={cardBtnUrl}
      title={cardBtnText}
      aria-label={cardBtnText}
      className="flex-1 py-2.5 px-3 bg-gradient-to-r from-[#0284c7] to-[#2563eb] hover:from-[#0369a1] hover:to-[#1d4ed8] text-white font-extrabold rounded-xl transition-all text-center shadow text-sm flex items-center justify-center gap-1.5"
    >
      <span className="truncate">{cardBtnText}</span>
    </Link>
  );

  const aiBtn = showAi && (
    <button
      type="button"
      data-ai-trigger="true"
      title={aiGuideText}
      aria-label={aiGuideText}
      className="w-full py-2 px-3 bg-[#090e1a] hover:bg-[#131d33] text-sky-200 font-bold rounded-xl transition-all text-center shadow text-xs sm:text-sm flex items-center justify-center gap-1 border border-sky-400/25 cursor-pointer"
    >
      <span>✨</span>
      <span className="truncate">{aiGuideText}</span>
    </button>
  );

  return (
    <div className="mt-auto pt-2 space-y-2">
      {(hasCta || showWa) && (
        <div className="flex items-center gap-2">
          {ctaLink}
          {showWa && waBtn}
        </div>
      )}
      {aiBtn}
    </div>
  );
}

function renderSplitSection(section: any, currentLang: SupportedLocale, formatUrl: UrlFormatter, key: string, pageName: string) {
  const isImageLeft = section.layoutDirection === 'imageLeft';
  const buttonText = resolveLocalizedText(section.ctaText, currentLang, 'Book Now');
  const buttonUrl = formatUrl(resolveLocalizedText(section.ctaUrl, currentLang), '#booking');
  const resolvedImage = section.imageUrl || section.bgImageUrl;
  const videoUrl = section.bgVideoUrl || section.videoUrl;
  const sectionTitle = resolveSectionHeading(section.title, currentLang, pageName, 'Experience Highlights');
  const descContent = resolveMultiLangValue(section.description, currentLang);

  return (
    <section
      key={key}
      className={`${LONG_DESC_BOX_CLASS} overflow-hidden p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center`}
    >
      <div
        className={`group md:col-span-5 relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#090e1a] ${
          isImageLeft ? 'md:order-1' : 'md:order-2'
        }`}
      >
        <MediaFrame
          imageUrl={resolvedImage}
          videoUrl={videoUrl}
          alt={`${sectionTitle} - ${BRAND_NAME}`}
          title={sectionTitle}
          sizes="(max-width: 768px) 100vw, 420px"
          blendMode="tripBlend"
          wrapperClass="relative w-full h-full"
        />
        {!videoUrl && !resolvedImage && (
          <div className="w-full h-full bg-[#090e1a] flex items-center justify-center text-slate-400 text-sm">
            No Media Available
          </div>
        )}
      </div>

      <div
        className={`md:col-span-7 flex flex-col items-start text-start space-y-3 ${
          isImageLeft ? 'md:order-2' : 'md:order-1'
        }`}
      >
        <h2 className="text-xl md:text-2xl font-extrabold text-white leading-snug">{sectionTitle}</h2>
        <div className="max-w-none text-slate-100 text-[15px] sm:text-base leading-relaxed text-start w-full">
          <RichOrPlainText content={descContent} />
        </div>
        <PrimaryCtaLink href={buttonUrl} label={buttonText} className="mt-2 flex items-center gap-2 w-max" />
      </div>
    </section>
  );
}

function renderHeroSection(
  section: any,
  currentLang: SupportedLocale,
  formatUrl: UrlFormatter,
  key: string,
  pageName: string,
  isPrimaryHero: boolean
) {
  const resolvedHeroImage = section.imageUrl || section.bgImageUrl;
  const videoUrl = section.bgVideoUrl;
  const heroBtnText = resolveLocalizedText(section.ctaText, currentLang);
  const heroBtnUrl = formatUrl(resolveLocalizedText(section.ctaUrl, currentLang), '#booking');
  const heroTitle = resolveSectionHeading(section.title, currentLang, pageName, 'Trip & Dive Details');
  const heroBadge = resolveLocalizedText(section.badge, currentLang);
  const subtitleContent = resolveMultiLangValue(section.subtitle, currentLang);
  const hasMedia = Boolean(resolvedHeroImage || videoUrl);

  return (
    <section key={key} className={`${LONG_DESC_BOX_CLASS} overflow-hidden p-5 sm:p-6 text-start space-y-4`}>
      {hasMedia && (
        <div className="group -mx-5 -mt-5 sm:-mx-6 sm:-mt-6 mb-2 bg-[#090e1a]">
          <MediaFrame
            imageUrl={resolvedHeroImage}
            videoUrl={videoUrl}
            alt={`${heroTitle} - ${BRAND_NAME} Hurghada`}
            title={heroTitle}
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 85vw, 1100px"
            priority={isPrimaryHero}
            blendMode="tripBlend"
            wrapperClass="relative w-full h-[240px] sm:h-[340px] overflow-hidden"
          />
        </div>
      )}

      {heroBadge && (
        <span className="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-black text-sky-300 border border-sky-400/35">
          {heroBadge}
        </span>
      )}
      <h2 className="text-xl sm:text-2xl font-extrabold text-white">{heroTitle}</h2>
      <div className="text-slate-100 max-w-none text-start text-[15px] sm:text-base leading-relaxed w-full">
        <RichOrPlainText content={subtitleContent} />
      </div>
      {heroBtnText && (
        <div className="pt-1">
          <PrimaryCtaLink href={heroBtnUrl} label={heroBtnText} className="inline-flex items-center gap-2 px-6 py-3" />
        </div>
      )}
    </section>
  );
}

function renderSliderSection(section: any, currentLang: SupportedLocale, formatUrl: UrlFormatter, key: string, pageName: string) {
  const sliderTitle = resolveLocalizedText(section.sectionTitle, currentLang);
  return (
    <div key={key} className="space-y-4">
      {sliderTitle && <h2 className={SECTION_TITLE_CLASS}>{sliderTitle}</h2>}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {section.slides?.map((slide: any, sIdx: number) => {
          const captionText = resolveLocalizedText(slide.caption, currentLang, pageName);
          const slideHref = resolveLocalizedText(slide.slideUrl, currentLang);
          return (
            <div
              key={slide._key || `${key}-slide-${sIdx}`}
              className={`${CARD_SURFACE_CLASS} overflow-hidden group hover:-translate-y-1`}
            >
              <MediaFrame
                imageUrl={slide.imageUrl}
                alt={`${captionText} - ${BRAND_NAME}`}
                title={captionText}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                blendMode="tripBlend"
                wrapperClass="relative aspect-video w-full overflow-hidden"
              />
              {captionText && (
                <div className="p-3.5 flex items-center justify-between bg-[#090e1a]">
                  <p className="font-bold text-white text-sm sm:text-[15px] m-0">{captionText}</p>
                  {slideHref && (
                    <Link href={formatUrl(slideHref, '#')} title={captionText} aria-label={captionText} className="text-xs sm:text-sm text-sky-400 hover:underline font-bold">
                      View →
                    </Link>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function renderGridCardsSection(
  section: any,
  currentLang: SupportedLocale,
  formatUrl: UrlFormatter,
  key: string,
  index: number,
  pageName: string,
  aiGuideText: string,
  whatsappText: string,
  basePriceEur: number | null,
  resolveCardLivePrice: PriceResolver,
  hasHeroImage: boolean
) {
  const gridHeading = resolveLocalizedText(section.sectionTitle, currentLang);

  return (
    <div key={key} className="space-y-5">
      {gridHeading && <h2 className={SECTION_TITLE_CLASS}>{gridHeading}</h2>}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {section.cards?.map((card: any, cIdx: number) => {
          const resolvedTitle = formatCleanDisplayTitle(
            resolveLocalizedText(card.linkedTitle, currentLang) ||
              resolveLocalizedText(card.cardTitle, currentLang) ||
              pageName ||
              BRAND_NAME
          );
          const cardBtnText = resolveLocalizedText(card.cardCtaText, currentLang, 'View Packages');
          const cardBtnUrl = formatUrl(resolveLocalizedText(card.cardCtaUrl, currentLang), card.linkedSlug || card.serviceSlug || '#');
          const cardDescContent = resolveMultiLangValue(card.cardDesc, currentLang);
          const summaryPoints = extractKeyPoints(cardDescContent, 3);
          const livePrice = resolveCardLivePrice(card);
          const displayPrice = livePrice
            ? `€${livePrice}`
            : card.servicePrice
            ? `€${card.servicePrice}`
            : basePriceEur
            ? `€${basePriceEur}`
            : card.priceText || null;
          const hasCta = Boolean(cardBtnText);
          const showAi = card.showAiGuide !== false;
          const showWa = card.showWhatsApp !== false;
          const modalId = `wa-modal-${index}-${cIdx}`;
          const displayFeatures = (card.features || []).slice(0, 4);
          const cardKey = card._key || card.linkedSlug || card.serviceSlug || `${key}-card-${cIdx}`;

          return (
            <div
              key={cardKey}
              className="bg-[#090e1a] border border-sky-400/20 rounded-[28px] overflow-hidden p-4 flex flex-col justify-between shadow-[0_14px_34px_rgba(2,6,23,0.75)] text-start relative group hover:border-sky-400/50 hover:-translate-y-1 transition-all duration-300"
            >
              <input type="checkbox" id={modalId} className="peer hidden" />
              <div>
                <MediaFrame
                  imageUrl={card.cardImageUrl}
                  alt={`${resolvedTitle} - ${BRAND_NAME} Hurghada`}
                  title={resolvedTitle}
                  priority={!hasHeroImage && index === 0 && cIdx === 0}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                  wrapperClass="relative -mx-4 -mt-4 aspect-[16/10] overflow-hidden mb-3"
                  blendMode="cardBleed"
                />

                <p className="text-lg sm:text-xl font-extrabold text-white mb-2 leading-snug">{resolvedTitle}</p>

                {displayPrice && (
                  <div className="flex items-baseline gap-1.5 mb-2.5">
                    <span className="text-2xl sm:text-3xl font-black text-sky-300">{displayPrice}</span>
                    <span className="text-xs sm:text-sm text-slate-400 font-bold">/ person</span>
                  </div>
                )}

                {summaryPoints.length > 0 && (
                  <ul className="space-y-1.5 mb-3 text-slate-300 text-xs sm:text-sm leading-snug">
                    {summaryPoints.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="text-sky-400 font-black mt-0.5 shrink-0">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {displayFeatures.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-3 border-b border-white/10 pb-3">
                    {displayFeatures.map((feat: any, fIdx: number) =>
                      feat?.featureText ? (
                        <div
                          key={feat._key || `${cardKey}-feat-${fIdx}`}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#0d1424] border border-white/10 rounded-lg text-xs font-bold text-slate-200"
                        >
                          {feat.emoji && <span className="text-sky-400 text-xs">{feat.emoji}</span>}
                          <span>{feat.featureText}</span>
                        </div>
                      ) : null
                    )}
                  </div>
                )}
              </div>

              {(hasCta || showAi || showWa) &&
                renderCardActions(modalId, cardBtnUrl, cardBtnText, hasCta, showAi, showWa, aiGuideText, whatsappText)}

              {showWa && (
                <div className="hidden peer-checked:flex fixed inset-0 z-[99999] items-center justify-center p-4">
                  <label htmlFor={modalId} className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-pointer"></label>
                  <div className="relative z-10 bg-[#090e1a] border border-sky-500/35 rounded-3xl shadow-2xl p-6 w-80 text-white flex flex-col items-center text-center">
                    <p className="text-base font-extrabold text-slate-100 mb-2">Select an app to open</p>
                    <p className="text-xs text-slate-400 mb-6 leading-relaxed">Choose your preferred WhatsApp line to inquire directly.</p>
                    <div className="flex items-center justify-center gap-8 mb-6 w-full">
                      {WA_LINES.map((item) => {
                        const msg = encodeURIComponent(`Hello, I would like to inquire about ${resolvedTitle}${displayPrice ? ` (${displayPrice})` : ''}`);
                        return (
                          <a
                            key={item.number}
                            href={`https://wa.me/${item.number}?text=${msg}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Chat with ${item.label}`}
                            className="flex flex-col items-center gap-2 group cursor-pointer"
                          >
                            <div className="relative w-14 h-14 bg-[#0d1424] rounded-2xl flex items-center justify-center border border-white/15 group-hover:border-[#22c55e] shadow-md">
                              <WaIcon className="w-8 h-8 text-[#22c55e]" />
                            </div>
                            <span className="text-xs font-bold text-slate-300">{item.label}</span>
                          </a>
                        );
                      })}
                    </div>
                    <label htmlFor={modalId} className="text-sky-400 hover:text-sky-300 text-sm font-extrabold cursor-pointer mt-2">
                      Cancel
                    </label>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function renderInternalLinksSection(section: any, currentLang: SupportedLocale, key: string) {
  const internalTitle = resolveLocalizedText(section.sectionTitle, currentLang);
  return (
    <div key={key} className="space-y-6 pt-10 border-t border-white/10 w-full">
      {internalTitle && <h2 className={SECTION_TITLE_CLASS}>{internalTitle}</h2>}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {section.pages?.map((page: any) => {
          if (!page?.slug) return null;
          const pageUrl = `/${currentLang}/services/${page.slug}`;
          const pageTitle = formatCleanDisplayTitle(resolveLocalizedText(page.title, currentLang, 'Service'));
          return (
            <Link
              key={page.slug}
              href={pageUrl}
              title={pageTitle}
              aria-label={pageTitle}
              className={`group ${CARD_SURFACE_CLASS} hover:border-sky-400 p-4 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 cursor-pointer`}
            >
              <div>
                <MediaFrame
                  imageUrl={page.imageUrl}
                  alt={`${pageTitle} - ${BRAND_NAME}`}
                  title={pageTitle}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                  blendMode="tripBlend"
                  wrapperClass="relative aspect-video rounded-2xl overflow-hidden mb-3"
                />
                {!page.imageUrl && (
                  <div className="w-full h-32 bg-[#090e1a] rounded-2xl mb-3 flex items-center justify-center text-slate-400 text-xs">
                    No Image Available
                  </div>
                )}
                <p className="text-lg font-extrabold text-white mb-1 group-hover:text-sky-400 transition-colors">{pageTitle}</p>
              </div>
              <div className="mt-3 flex items-center gap-2 text-sky-400 font-bold text-sm group-hover:translate-x-1 transition-transform">
                <span>Explore More →</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function renderSingleSection(
  section: any,
  currentLang: SupportedLocale,
  formatUrl: UrlFormatter,
  index: number,
  pageName: string,
  aiGuideText: string,
  whatsappText: string,
  basePriceEur: number | null,
  resolveCardLivePrice: PriceResolver,
  hasHeroImage: boolean
) {
  const key = section._key || `section-${section._type}-${index}`;
  const isPrimaryHero = hasHeroImage && index === mainSectionsFirstHeroIndex(section);

  switch (section._type) {
    case 'splitSection':
      return renderSplitSection(section, currentLang, formatUrl, key, pageName);
    case 'heroSection':
      return renderHeroSection(section, currentLang, formatUrl, key, pageName, isPrimaryHero || index === 0);
    case 'sliderSection':
      return renderSliderSection(section, currentLang, formatUrl, key, pageName);
    case 'gridCardsSection':
      return renderGridCardsSection(
        section,
        currentLang,
        formatUrl,
        key,
        index,
        pageName,
        aiGuideText,
        whatsappText,
        basePriceEur,
        resolveCardLivePrice,
        hasHeroImage
      );
    case 'customHtmlSection': {
      const customTitle = resolveLocalizedText(section.sectionTitle, currentLang);
      return (
        <div key={key} className="space-y-6 w-full pt-4">
          {customTitle && <h2 className={SECTION_TITLE_CLASS}>{customTitle}</h2>}
          {section.htmlCode && <div className="w-full custom-html-wrapper" dangerouslySetInnerHTML={{ __html: section.htmlCode }} />}
        </div>
      );
    }
    case 'internalLinksSection':
      return renderInternalLinksSection(section, currentLang, key);
    default:
      return null;
  }
}

function mainSectionsFirstHeroIndex(section: any): number {
  return section?._type === 'heroSection' && (section?.imageUrl || section?.bgImageUrl) ? 0 : -1;
}

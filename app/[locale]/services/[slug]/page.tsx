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
  'The Lighthouse Diving Centre', 'The Lighthouse Diving Hurghada', 'The Lighthouse Diving Center Hurghada',
  'The Lighthouse Dive Center', 'The Lighthouse Dive Center Hurghada', 'The Light House Hurghada',
  'The Light House Diving', 'The Light House Diving Center', 'The Light House Diving Center Hurghada',
  'The Light House Dive Center Hurghada', 'The Lighthouse Center', 'The Light House Center',
  'Center Lighthouse', 'Centre Lighthouse', 'Dive Center Lighthouse', 'Diving Center Lighthouse',
  'Light diver Hurghada', 'light Hurghada', 'lighthouse', 'lighthouse diving', 'lighthouse Hurghada',
  'Hurghada lighthouse', 'Diving lighthouse', 'lighthouse diving Hurghada', 'the lighthouse diving',
  'the lighthouse diving Hurghada', 'lighthouse diving center', 'the lighthouse diving center',
  'the light house diving center', 'diving center Hurghada lighthouse', 'Hurghada diving center lighthouse',
  'Dahab lighthouse center', 'The Light House Tauchbasis Hurghada', 'lighthouse Tauchbasis Hurghada',
  'The Light House Centre de Plongée Hurghada', 'lighthouse Centre de Plongée Hurghada',
  'The Light House Centrum Nurkowe Hurghada', 'lighthouse Centrum Nurkowe Hurghada',
];

const KW = [
  'lighthouse', 'the lighthouse', 'the light house', 'light Hurghada', 'light diver Hurghada',
  'lighthouse Hurghada', 'Hurghada lighthouse', 'the lighthouse Hurghada', 'the light house Hurghada',
  'lighthouse diving', 'diving lighthouse', 'lighthouse diving Hurghada', 'the lighthouse diving',
  'the lighthouse diving Hurghada', 'the light house diving', 'the light house diving Hurghada',
  'lighthouse diving center', 'lighthouse diving centre', 'the lighthouse diving center',
  'the light house diving center', 'the lighthouse center', 'the light house center',
  'center lighthouse', 'centre lighthouse', 'dive center lighthouse', 'diving center lighthouse',
  'the lighthouse diving center Hurghada', 'the light house diving center Hurghada',
  'diving center Hurghada lighthouse', 'Hurghada diving center lighthouse', 'Dahab lighthouse center',
  'diving in Hurghada', 'diving Hurghada', 'scuba diving Hurghada', 'scuba diving in Hurghada',
  'diving center', 'diving center Hurghada', 'diving centre Hurghada', 'dive center Hurghada',
  'best diving center in Hurghada', 'PADI diving center Hurghada', 'PADI dive center Hurghada',
  'CDWS diving center Hurghada', 'Red Sea diving Hurghada', 'PADI courses Hurghada',
  'PADI Open Water Hurghada', 'PADI Advanced Open Water Hurghada', 'PADI Divemaster Hurghada',
  'daily boat diving Hurghada', 'introductory dive Hurghada', 'beginner diving Hurghada',
  'house reef diving Hurghada', 'Long Beach Resort Hurghada diving', 'Long Beach Resort diving center',
  'Sahl Hasheesh diving', 'diving in Sahl Hasheesh', 'Sahl Hasheesh diving center',
  'Dolphin House Hurghada', 'Dolphin House snorkeling Hurghada', 'snorkeling trips Hurghada',
  'wreck diving Hurghada', 'SS Thistlegorm wreck diving', 'Abu Nuhas wreck diving',
  'Red Sea sea safari Hurghada',
  'Tauchen in Hurghada', 'Tauchen Hurghada', 'Tauchbasis Hurghada', 'Tauchcenter Hurghada',
  'Tauchschule Hurghada', 'Beste Tauchbasis Hurghada', 'PADI Tauchbasis Hurghada',
  'PADI Tauchkurse Hurghada', 'lighthouse Tauchen Hurghada', 'Hurghada lighthouse Tauchen',
  'light Hurghada Tauchen', 'The Lighthouse Tauchbasis Hurghada', 'Long Beach Resort Hurghada Tauchen',
  'Sahl Hasheesh Tauchen', 'Schnuppertauchen Hurghada', 'Dolphin House Hurghada Schnorcheln',
  'Wracktauchen Hurghada Thistlegorm',
  'plongée à Hurghada', 'plongée Hurghada', 'plongée sous-marine Hurghada',
  'centre de plongée Hurghada', 'club de plongée Hurghada', 'école de plongée Hurghada',
  'centre PADI Hurghada', 'cours PADI Hurghada', 'lighthouse plongée Hurghada',
  'Hurghada lighthouse plongée', 'light Hurghada plongée', 'The Lighthouse Centre de Plongée Hurghada',
  'Long Beach Resort Hurghada Plongée', 'Sahl Hasheesh Plongée', 'baptême de plongée Hurghada',
  'Dolphin House Hurghada Snorkeling', 'plongée épaves Mer Rouge Thistlegorm',
  'nurkowanie w Hurghadzie', 'nurkowanie Hurghada', 'centrum nurkowe Hurghada',
  'baza nurkowa Hurghada', 'szkoła nurkowania Hurghada', 'centrum nurkowe PADI Hurghada',
  'kursy PADI Hurghada', 'lighthouse nurkowanie Hurghada', 'Hurghada lighthouse nurkowanie',
  'light Hurghada nurkowanie', 'The Lighthouse Centrum Nurkowe Hurghada',
  'Long Beach Resort Hurghada Nurkowanie', 'Sahl Hasheesh Nurkowanie', 'nurkowanie próbne Hurghada',
  'Dolphin House Hurghada Snorkeling', 'nurkowanie wrakowe Thistlegorm',
];

const WA_LINES = [
  { label: `${BRAND_NAME} WhatsApp`, number: LIGHTHOUSE_WHATSAPP, isCloned: false },
  { label: `${BRAND_NAME} Desk`, number: SECONDARY_WHATSAPP, isCloned: false },
];

const WA_PATH =
  'M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z';

const WaIcon = ({ className = 'w-5 h-5' }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d={WA_PATH} />
  </svg>
);

const normalizeLocale = (locale: string): SupportedLocale =>
  (SUPPORTED_LOCALES as readonly string[]).includes(locale) ? (locale as SupportedLocale) : 'en';

function parsePrice(raw: unknown, fallback: number): number {
  if (typeof raw === 'number' && Number.isFinite(raw) && raw > 0) return raw;
  if (typeof raw === 'string') {
    const num = Number(raw.replace(/[^0-9.]/g, ''));
    if (Number.isFinite(num) && num > 0) return num;
  }
  return fallback;
}

function resolveMultiLangValue(field: any, currentLang: SupportedLocale): any {
  if (!field) return null;
  if (typeof field === 'string' || Array.isArray(field)) return field;
  return field[currentLang] || field.en || null;
}

function normalizeKeywords(rawKeywords: any, currentLang: SupportedLocale): string[] {
  const resolved = resolveMultiLangValue(rawKeywords, currentLang);
  if (Array.isArray(resolved)) {
    return resolved.map((k) => String(k).trim()).filter(Boolean);
  }
  if (typeof resolved === 'string' && resolved.trim()) {
    return resolved
      .split(/[,،]/)
      .map((k) => k.trim())
      .filter(Boolean);
  }
  return [];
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
    email: 'therighthouse2027@gmail.com',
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

  const query = `*[_type == "flexiblePage" && lower(slug.current) == lower($cleanSlug) && isActive != false][0]{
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
      slides[]{ "imageUrl": image.asset->url, caption, slideUrl },
      cards[]{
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
        features[]{ "featureText": featureText[$currentLang], emoji },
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
  }`;
  return await client.fetch(
    query,
    { cleanSlug, currentLang },
    { cache: 'no-store', next: { revalidate: 0 } }
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const pageData = await getFlexiblePage(slug, locale);

  const currentLang = normalizeLocale(locale);
  const safeSlug = encodeURIComponent(decodeURIComponent(slug).trim());

  const fallbackTitle =
    typeof pageData?.name === 'object'
      ? pageData.name?.[currentLang] || pageData.name?.en || BRAND_NAME
      : pageData?.name || BRAND_NAME;

  const canonicalUrl = `${SITE_URL}/${currentLang}/services/${safeSlug}`;
  const metaDescription =
    pageData?.metaDescription ||
    `Diving in Hurghada — Explore ${fallbackTitle} with ${BRAND_NAME} (The Lighthouse / Hurghada lighthouse / lighthouse diving / The Lighthouse Center) at Long Beach Resort, Sahl Hasheesh Road, Hurghada (PADI #7181 & CDWS #101289).`;
  const ogImage = pageData?.mainCoverImageUrl || DEFAULT_SERVICE_IMAGE;
  const isIndexable = Boolean(pageData);
  const pageKeywords = normalizeKeywords(pageData?.targetKeywords, currentLang);
  const resolvedKeywords = pageKeywords.length > 0 ? Array.from(new Set([...pageKeywords, ...KW])) : KW;

  return {
    title: pageData?.metaTitle || `${fallbackTitle} | ${BRAND_NAME}, Hurghada Lighthouse & Dive Center Lighthouse`,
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
      title: pageData?.metaTitle || fallbackTitle,
      description: metaDescription,
      url: canonicalUrl,
      siteName: `${BRAND_NAME} Diving Center Hurghada`,
      images: [{ url: ogImage, width: 1200, height: 630, alt: `${fallbackTitle} - ${BRAND_NAME} Hurghada` }],
      locale: currentLang,
      type: pageData?.pageCategory === 'articles' ? 'article' : 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: pageData?.metaTitle || fallbackTitle,
      description: metaDescription,
      images: [ogImage],
    },
  };
}

const portableTextComponents = {
  list: {
    bullet: ({ children }: any) => <ul className="space-y-2.5 my-4">{children}</ul>,
    number: ({ children }: any) => <ol className="list-decimal pl-5 space-y-2 my-4 text-sky-200">{children}</ol>,
  },
  listItem: {
    bullet: ({ children }: any) => (
      <li className="flex items-start gap-2.5 text-slate-200 leading-relaxed bg-slate-900/60 border border-sky-500/15 rounded-xl px-3.5 py-2.5">
        <span className="text-sky-400 font-bold mt-0.5 shrink-0">•</span>
        <span className="flex-1">{children}</span>
      </li>
    ),
    number: ({ children }: any) => <li className="leading-relaxed text-slate-200">{children}</li>,
  },
  block: {
    h2: ({ children }: any) => (
      <h2 className="text-xl md:text-2xl font-bold text-white mt-7 mb-3 pb-2 border-b border-sky-500/20">
        {children}
      </h2>
    ),
    h3: ({ children }: any) => (
      <h3 className="text-base md:text-lg font-bold text-sky-300 mt-5 mb-2.5 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-sky-400 inline-block"></span>
        <span>{children}</span>
      </h3>
    ),
    normal: ({ children }: any) => <p className="mb-3 leading-relaxed text-slate-200">{children}</p>,
  },
  marks: {
    link: ({ value, children }: any) => {
      const href = value?.href || '#';
      const linkTitle = typeof children === 'string' ? children : 'External Link';
      return (
        <Link href={href} title={linkTitle} aria-label={linkTitle} className="text-sky-400 hover:text-sky-300 underline underline-offset-2">
          {children}
        </Link>
      );
    },
  },
};

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const pageData = await getFlexiblePage(slug, locale);

  if (!pageData) {
    return (
      <main className="min-h-screen pt-40 text-center text-white">
        <h1 className="text-3xl font-bold mb-4">Service Not Found</h1>
        <p className="text-slate-400 mb-6">Could not find service with slug: {slug}</p>
        <Link href={`/${locale}`} title="Back to Home" aria-label="Back to Home" className="text-sky-400 underline">
          Back to Home
        </Link>
      </main>
    );
  }

  const currentLang = normalizeLocale(locale);
  const safeSlug = encodeURIComponent(decodeURIComponent(slug).trim());
  const backText =
    locale === 'ar'
      ? 'العودة للرئيسية'
      : locale === 'de'
      ? 'Zurück zur Startseite'
      : locale === 'fr'
      ? "Retour à l'accueil"
      : 'Back to Home';
  const aiGuideText = 'Ask AI Guide';
  const whatsappText =
    locale === 'de'
      ? 'Über WhatsApp buchen'
      : locale === 'fr'
      ? 'Réserver via WhatsApp'
      : locale === 'pl'
      ? 'Zarezerwuj przez WhatsApp'
      : 'Book via WhatsApp';

  const pageName =
    typeof pageData.name === 'object'
      ? pageData.name?.[currentLang] || pageData.name?.en || 'Service'
      : pageData.name;

  const formatUrl = (rawUrl: string | undefined, defaultSlug: string) => {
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

  const formTitleText = bookingSection?.formTitle
    ? bookingSection.formTitle[currentLang] || bookingSection.formTitle.en
    : null;

  const basePriceEur =
    typeof pageData.basePriceEur === 'number' && pageData.basePriceEur > 0 ? pageData.basePriceEur : null;

  const vessel = pageData.capacityOps?.vessel;
  const maxCap = pageData.capacityOps?.maxCapacity;
  const bookedCap = pageData.capacityOps?.bookedCapacity ?? 0;
  const remainingSeats = typeof maxCap === 'number' ? Math.max(0, maxCap - bookedCap) : null;
  const utilizationPct =
    typeof maxCap === 'number' && maxCap > 0 ? Math.min(100, Math.round((bookedCap / maxCap) * 100)) : null;

  const waPhone = pageData.whatsappMarketing?.whatsappPhone || LIGHTHOUSE_WHATSAPP;
  const waCustomMsg =
    pageData.whatsappMarketing?.customMessage ||
    `Hello ${BRAND_NAME}! I want to book ${pageName}${basePriceEur ? ` (€${basePriceEur})` : ''}${vessel ? ` on ${vessel}` : ''}. Please confirm current seat availability.`;
  const directWaLink = `https://wa.me/${waPhone}?text=${encodeURIComponent(waCustomMsg)}`;

  const shortDescContent = pageData.shortDescription?.[currentLang] || pageData.shortDescription?.en;
  const plainShortDescription =
    typeof shortDescContent === 'string'
      ? shortDescContent
      : `${pageName} package with ${BRAND_NAME} (The Lighthouse Hurghada) in Hurghada, Red Sea.`;

  const includedContent = pageData.includedInPrice?.[currentLang] || pageData.includedInPrice?.en;
  const notIncludedContent = pageData.notIncludedInPrice?.[currentLang] || pageData.notIncludedInPrice?.en;
  const pricingDetailsContent = pageData.pricingDetails?.[currentLang] || pageData.pricingDetails?.en;

  const durationFact = resolveMultiLangValue(pageData.geoFacts?.duration, currentLang);
  const divesCountFact = resolveMultiLangValue(pageData.geoFacts?.divesCount, currentLang);
  const departureFact = resolveMultiLangValue(pageData.geoFacts?.departurePoint, currentLang);
  const skillLevelFact = pageData.geoFacts?.skillLevel;
  const pageKeywords = normalizeKeywords(pageData?.targetKeywords, currentLang);

  const hasQuickFacts = Boolean(durationFact || divesCountFact || departureFact || skillLevelFact);
  const hasTripDashboardBar = Boolean(basePriceEur || vessel || typeof maxCap === 'number' || hasQuickFacts);
  const hasPricingBreakdown = Boolean(includedContent || notIncludedContent || pricingDetailsContent);

  const validFaqs = Array.isArray(pageData.faqs)
    ? pageData.faqs.filter((item: any) => item?.question && item?.answer)
    : [];

  const canonicalPageUrl = `${SITE_URL}/${currentLang}/services/${safeSlug}`;
  const mainImage = pageData.mainCoverImageUrl || DEFAULT_SERVICE_IMAGE;
  const numericPrice = parsePrice(basePriceEur ?? bookingSection?.defaultAdultPrice, 0);
  const priceValidUntil = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const cardsSection = pageData.sections?.find((s: any) => s._type === 'gridCardsSection');
  const schemaItems =
    cardsSection?.cards?.map((card: any, idx: number) => {
      const cardTitle =
        card.linkedTitle?.[currentLang] ||
        card.linkedTitle?.en ||
        card.cardTitle?.[currentLang] ||
        card.cardTitle?.en ||
        pageName;
      const parsedCardPrice = parsePrice(card.linkedPrice ?? card.servicePrice ?? basePriceEur ?? card.priceText, numericPrice);
      const cardUrl = formatUrl(card.cardCtaUrl?.[currentLang] || card.cardCtaUrl?.en, card.linkedSlug || card.serviceSlug || '');
      const cardImg = card.cardImageUrl || mainImage;
      const fullCardUrl = `${SITE_URL}${cardUrl}`;
      const cardDescText =
        typeof card.cardDesc === 'string' ? card.cardDesc : `${cardTitle} with ${BRAND_NAME} in Hurghada, Red Sea.`;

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
        ...(typeof durationFact === 'string' && durationFact ? { duration: durationFact } : {}),
        ...(typeof departureFact === 'string' && departureFact
          ? {
              itinerary: {
                '@type': 'Place',
                name: departureFact,
              },
            }
          : {}),
        offers: makeOffer(numericPrice, priceValidUntil, canonicalPageUrl, pageName, plainShortDescription, remainingSeats === null || remainingSeats > 0),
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

  if (validFaqs.length > 0) {
    graphItems.push({
      '@type': 'FAQPage',
      '@id': `${canonicalPageUrl}#faq`,
      inLanguage: currentLang,
      mainEntity: validFaqs.map((faq: any) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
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

  return (
    <main className="min-h-screen pt-28 pb-24 px-4 sm:px-6 max-w-7xl mx-auto text-white relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': graphItems }) }}
      />

      {/* Top Navigation & Trust Badges */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <Link
          href={`/${currentLang}`}
          title={backText}
          aria-label={backText}
          className="inline-flex items-center gap-2 text-slate-300 hover:text-white bg-slate-900/80 hover:bg-slate-800 border border-sky-500/20 px-4 py-2 rounded-xl text-sm transition-colors"
        >
          <svg className="w-4 h-4 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
          <span>{backText}</span>
        </Link>

        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="px-3 py-1.5 rounded-full bg-sky-950/80 text-sky-300 border border-sky-500/30">
            PADI #7181 • CDWS #101289
          </span>
          <span className="px-3 py-1.5 rounded-full bg-slate-900 text-slate-200 border border-white/10">
            Long Beach Resort, Hurghada
          </span>
        </div>
      </div>

      {/* Hero Header Card: Balanced Title, Summary & Cover Photo */}
      <header className="bg-gradient-to-br from-[#0b192e] via-[#091324] to-[#060d19] border border-sky-500/20 rounded-[28px] p-6 sm:p-8 md:p-10 mb-10 shadow-2xl">
        <div className={`grid grid-cols-1 ${pageData.mainCoverImageUrl ? 'lg:grid-cols-12' : ''} gap-8 items-center`}>
          <div className={`${pageData.mainCoverImageUrl ? 'lg:col-span-7' : ''} space-y-4 text-start`}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/25 text-sky-300 text-xs font-semibold">
              <span>🤿</span>
              <span>{BRAND_NAME} Diving Center</span>
            </div>

            <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight tracking-tight">
              {pageName}
            </h1>

            {shortDescContent && (
              <div className="text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
                {Array.isArray(shortDescContent) ? (
                  <PortableText value={shortDescContent} components={portableTextComponents} />
                ) : (
                  <p>{shortDescContent}</p>
                )}
              </div>
            )}
          </div>

          {pageData.mainCoverImageUrl && (
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/11] w-full rounded-2xl overflow-hidden border border-sky-400/20 shadow-xl">
                <Image
                  src={pageData.mainCoverImageUrl}
                  alt={`${pageName} - ${BRAND_NAME} Hurghada`}
                  title={pageName}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Price, Capacity & Quick Facts Bar */}
      {hasTripDashboardBar && (
        <section className="mb-12 bg-[#0b1322] border border-sky-500/20 rounded-[24px] p-5 sm:p-6 md:p-8 shadow-xl space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="flex flex-col gap-1 border-b md:border-b-0 md:border-r border-white/10 pb-4 md:pb-0 md:pr-6">
              <span className="text-xs uppercase tracking-wider text-sky-300/80 font-bold">
                {locale === 'de' ? 'Preis pro Person' : locale === 'fr' ? 'Prix par personne' : locale === 'pl' ? 'Cena za osobę' : 'Package Price'}
              </span>
              {basePriceEur ? (
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl md:text-4xl font-black text-white">€{basePriceEur}</span>
                  <span className="text-xs text-slate-400">/ guest</span>
                </div>
              ) : (
                <span className="text-lg font-bold text-white mt-1">Contact for Custom Quote</span>
              )}
            </div>

            <div className="flex flex-col gap-2.5 border-b md:border-b-0 md:border-r border-white/10 pb-4 md:pb-0 md:pr-6">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                {vessel && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-sky-950/80 text-sky-200 px-3 py-1 rounded-full border border-sky-500/25">
                    <span>🛥️</span>
                    <span>{vessel}</span>
                  </span>
                )}

                {remainingSeats !== null && (
                  remainingSeats <= 0 ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-amber-950 text-amber-300 border border-amber-700 px-3 py-1 rounded-full">
                      <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                      <span>Fully Booked</span>
                    </span>
                  ) : remainingSeats <= 4 ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-amber-950 text-amber-300 border border-amber-700 px-3 py-1 rounded-full">
                      <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                      <span>Limited Seats ({remainingSeats} Left!)</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-emerald-950 text-emerald-300 border border-emerald-700 px-3 py-1 rounded-full">
                      <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                      <span>Available ({remainingSeats} Seats Open)</span>
                    </span>
                  )
                )}
              </div>

              {typeof maxCap === 'number' && maxCap > 0 && utilizationPct !== null && (
                <div className="w-full space-y-1.5 mt-1">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Boat Capacity Utilization</span>
                    <span className="font-mono text-white font-semibold">
                      {bookedCap} / {maxCap} Booked ({utilizationPct}%)
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-white/10">
                    <div
                      className={`h-full transition-all duration-500 ${remainingSeats !== null && remainingSeats <= 4 ? 'bg-amber-500' : 'bg-sky-400'}`}
                      style={{ width: `${utilizationPct}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={directWaLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={whatsappText}
                className="w-full py-3.5 px-5 bg-[#22c55e] hover:bg-[#16a34a] text-slate-950 font-bold rounded-2xl transition-all shadow-lg flex items-center justify-center gap-2 text-sm cursor-pointer"
              >
                <WaIcon className="w-5 h-5" />
                <span>{whatsappText}</span>
              </a>

              <button
                type="button"
                data-ai-trigger="true"
                aria-label={aiGuideText}
                className="w-full py-2.5 px-4 bg-sky-950/70 hover:bg-sky-900/70 text-sky-200 font-semibold rounded-xl transition-all text-xs flex items-center justify-center gap-1.5 border border-sky-400/25 cursor-pointer"
              >
                <span>✨</span>
                <span>{aiGuideText}</span>
              </button>
            </div>
          </div>

          {hasQuickFacts && (
            <div className="pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              {durationFact && (
                <div className="bg-slate-950/70 border border-white/10 rounded-2xl p-3.5">
                  <div className="text-sky-400 font-semibold mb-1">Schedule & Duration</div>
                  <div className="text-slate-100 font-medium">{String(durationFact)}</div>
                </div>
              )}
              {divesCountFact && (
                <div className="bg-slate-950/70 border border-white/10 rounded-2xl p-3.5">
                  <div className="text-sky-400 font-semibold mb-1">Dives Included</div>
                  <div className="text-slate-100 font-medium">{String(divesCountFact)}</div>
                </div>
              )}
              {skillLevelFact && (
                <div className="bg-slate-950/70 border border-white/10 rounded-2xl p-3.5">
                  <div className="text-sky-400 font-semibold mb-1">Diver Level</div>
                  <div className="text-slate-100 font-medium">{String(skillLevelFact)}</div>
                </div>
              )}
              {departureFact && (
                <div className="bg-slate-950/70 border border-white/10 rounded-2xl p-3.5">
                  <div className="text-sky-400 font-semibold mb-1">Departure Point</div>
                  <div className="text-slate-100 font-medium">{String(departureFact)}</div>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* Main Content & Booking Column */}
      {bookingSection ? (
        <div className="space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start relative">
            <div className="lg:col-span-2 space-y-12">
              {renderSections(mainSections, currentLang, safeSlug, formatUrl, pageName, aiGuideText, whatsappText, basePriceEur)}
              {hasPricingBreakdown &&
                renderPricingBreakdown(includedContent, notIncludedContent, pricingDetailsContent, currentLang)}
              {renderFaqSection(validFaqs)}
            </div>

            <div className="lg:col-span-1 lg:sticky lg:top-28">
              <BookingForm
                adultPrice={bookingSection.defaultAdultPrice ?? basePriceEur ?? 0}
                childPrice={bookingSection.defaultChildPrice ?? basePriceEur ?? 0}
                locale={currentLang}
                serviceName={pageName}
                formTitle={formTitleText}
              />
            </div>
          </div>

          {internalLinksSection &&
            renderSingleSection(internalLinksSection, currentLang, formatUrl, safeSlug, 0, pageName, aiGuideText, whatsappText, basePriceEur)}
        </div>
      ) : (
        <div className="max-w-6xl mx-auto space-y-12">
          {renderSections(mainSections, currentLang, safeSlug, formatUrl, pageName, aiGuideText, whatsappText, basePriceEur)}
          {hasPricingBreakdown &&
            renderPricingBreakdown(includedContent, notIncludedContent, pricingDetailsContent, currentLang)}
          {renderFaqSection(validFaqs)}
          {internalLinksSection &&
            renderSingleSection(internalLinksSection, currentLang, formatUrl, safeSlug, 0, pageName, aiGuideText, whatsappText, basePriceEur)}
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

function renderFaqSection(faqs: { question: string; answer: string }[]) {
  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="bg-[#0b1322] border border-sky-500/20 rounded-3xl p-6 md:p-8 shadow-xl space-y-4">
      <h2 className="text-xl md:text-2xl font-bold text-white">Frequently Asked Questions</h2>
      <div className="space-y-3">
        {faqs.map((item, idx) => (
          <details
            key={idx}
            className="group bg-[#08101e] border border-white/10 rounded-2xl p-4"
          >
            <summary className="font-semibold text-white cursor-pointer list-none flex items-center justify-between gap-3">
              <span>{item.question}</span>
              <span className="text-sky-400 text-sm">+</span>
            </summary>
            <p className="mt-2.5 text-slate-300 text-sm leading-relaxed">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function renderPricingBreakdown(includedContent: any, notIncludedContent: any, pricingDetailsContent: any, locale: string) {
  const incTitle = locale === 'de' ? 'Im Preis inbegriffen' : locale === 'fr' ? 'Inclus dans le prix' : locale === 'pl' ? 'W cenie' : 'What is Included';
  const notIncTitle = locale === 'de' ? 'Nicht inbegriffen' : locale === 'fr' ? 'Non inclus' : locale === 'pl' ? 'Opcjonalnie / Płatne' : 'Not Included / Extras';
  const detailsTitle = locale === 'de' ? 'Wichtige Details' : locale === 'fr' ? 'Détails importants' : locale === 'pl' ? 'Ważne informacje' : 'Important Details';

  const extractItems = (content: any): string[] => {
    if (!content) return [];
    if (Array.isArray(content)) {
      return content
        .flatMap((block: any) => (typeof block === 'string' ? [block] : block?.children ? [block.children.map((c: any) => c.text).join('')] : []))
        .filter(Boolean);
    }
    if (typeof content === 'string') {
      return content.split('\n').map((s) => s.trim().replace(/^[•\-\*]\s*/, '')).filter(Boolean);
    }
    return [];
  };

  const includedItems = extractItems(includedContent);
  const notIncludedItems = extractItems(notIncludedContent);

  return (
    <div className="space-y-8 my-6">
      {(includedItems.length > 0 || notIncludedItems.length > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {includedItems.length > 0 && (
            <div className="bg-[#0b1322] border border-sky-500/30 rounded-3xl p-6 md:p-7 shadow-xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-2xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-300 font-bold">✓</div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-white">{incTitle}</h3>
                  <span className="text-xs text-sky-300/80 font-medium">Included in this package</span>
                </div>
              </div>
              <div className="space-y-2.5">
                {includedItems.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-2xl bg-[#08101e] border border-white/10">
                    <span className="text-sky-400 mt-0.5 text-sm shrink-0">●</span>
                    <span className="text-slate-100 text-sm leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {notIncludedItems.length > 0 && (
            <div className="bg-[#0b1120] border border-white/10 rounded-3xl p-6 md:p-7 shadow-xl">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-2xl bg-slate-800 border border-white/10 flex items-center justify-center text-slate-300 font-bold">+</div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-white">{notIncTitle}</h3>
                  <span className="text-xs text-slate-400 font-medium">Extra fees or optional</span>
                </div>
              </div>
              <div className="space-y-2.5">
                {notIncludedItems.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 rounded-2xl bg-[#070c18] border border-white/10">
                    <span className="text-slate-400 mt-0.5 text-sm shrink-0">○</span>
                    <span className="text-slate-200 text-sm leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {pricingDetailsContent && (
        <div className="bg-[#0b1322] border border-sky-500/20 rounded-3xl p-6 md:p-7 shadow-xl">
          <h3 className="text-lg font-bold text-sky-300 mb-3 flex items-center gap-2">
            <span>ℹ️</span>
            <span>{detailsTitle}</span>
          </h3>
          <div className="text-slate-200 text-sm leading-relaxed">
            {Array.isArray(pricingDetailsContent) ? (
              <PortableText value={pricingDetailsContent} components={portableTextComponents} />
            ) : (
              <p>{String(pricingDetailsContent)}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function renderSections(
  sections: any[],
  currentLang: string,
  slug: string,
  formatUrl: Function,
  pageName: string,
  aiGuideText: string,
  whatsappText: string,
  basePriceEur: number | null
) {
  return sections.map((section: any, index: number) =>
    renderSingleSection(section, currentLang, formatUrl, slug, index, pageName, aiGuideText, whatsappText, basePriceEur)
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
          : 'w-full py-2.5 px-3 bg-[#22c55e] hover:bg-[#16a34a] text-slate-950 font-bold rounded-xl transition-all text-center shadow text-sm flex items-center justify-center gap-1.5 cursor-pointer'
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
      className="flex-1 py-2.5 px-3 bg-gradient-to-r from-[#0284c7] to-[#2563eb] hover:from-[#0369a1] hover:to-[#1d4ed8] text-white font-bold rounded-xl transition-all text-center shadow text-sm flex items-center justify-center gap-1.5"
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
      className="w-full py-2 px-3 bg-slate-900 hover:bg-slate-800 text-sky-200 font-semibold rounded-xl transition-all text-center shadow text-xs flex items-center justify-center gap-1 border border-sky-500/20 cursor-pointer"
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

function renderSingleSection(
  section: any,
  currentLang: string,
  formatUrl: Function,
  slug: string,
  index: number,
  pageName: string,
  aiGuideText: string,
  whatsappText: string,
  basePriceEur: number | null
) {
  if (section._type === 'splitSection') {
    const isImageLeft = section.layoutDirection === 'imageLeft';
    const buttonText = section.ctaText?.[currentLang] || section.ctaText?.en || 'Book Now';
    const buttonUrl = formatUrl(section.ctaUrl?.[currentLang] || section.ctaUrl?.en, `/contact?service=${slug}`);
    const resolvedImage = section.imageUrl || section.bgImageUrl;
    const videoUrl = section.bgVideoUrl || section.videoUrl;
    const imageAltTitle = section.title?.[currentLang] || section.title?.en || pageName;
    const descContent = section.description?.[currentLang] || section.description?.en;

    return (
      <section
        key={index}
        className="bg-[#0b1322] border border-sky-500/20 rounded-[24px] overflow-hidden p-6 sm:p-8 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center shadow-xl"
      >
        <div
          className={`md:col-span-6 relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-sky-400/15 shadow-lg bg-slate-950 ${
            isImageLeft ? 'md:order-1' : 'md:order-2'
          }`}
        >
          {videoUrl ? (
            <video src={videoUrl} autoPlay loop muted playsInline className="w-full h-full object-cover" />
          ) : resolvedImage ? (
            <Image
              src={resolvedImage}
              alt={`${imageAltTitle} - ${BRAND_NAME}`}
              title={imageAltTitle}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full bg-slate-900 flex items-center justify-center text-slate-400 text-sm">
              No Media Available
            </div>
          )}
        </div>

        <div
          className={`md:col-span-6 flex flex-col items-start text-start space-y-4 ${
            isImageLeft ? 'md:order-2' : 'md:order-1'
          }`}
        >
          <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-sky-950/90 text-sky-300 border border-sky-400/25">
            {BRAND_NAME} • Red Sea
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-snug">
            {section.title?.[currentLang] || section.title?.en}
          </h2>
          <div className="max-w-none text-slate-200 text-sm sm:text-base leading-relaxed text-start w-full">
            {descContent && <PortableText value={descContent} components={portableTextComponents} />}
          </div>
          <Link
            href={buttonUrl}
            title={buttonText}
            aria-label={buttonText}
            className="mt-2 px-6 py-3 bg-gradient-to-r from-[#0284c7] to-[#2563eb] hover:from-[#0369a1] hover:to-[#1d4ed8] text-white font-bold rounded-2xl transition-all shadow-lg flex items-center gap-2 text-sm cursor-pointer w-max"
          >
            <span>{buttonText}</span>
          </Link>
        </div>
      </section>
    );
  }

  if (section._type === 'heroSection') {
    const resolvedHeroImage = section.imageUrl || section.bgImageUrl;
    const videoUrl = section.bgVideoUrl;
    const heroBtnText = section.ctaText?.[currentLang] || section.ctaText?.en;
    const heroBtnUrl = formatUrl(section.ctaUrl?.[currentLang] || section.ctaUrl?.en, slug ? `/contact?service=${slug}` : '#');
    const heroAltTitle = section.title?.[currentLang] || section.title?.en || pageName;
    const heroBadge = section.badge?.[currentLang] || section.badge?.en;
    const subtitleContent = section.subtitle?.[currentLang] || section.subtitle?.en;

    return (
      <div key={index} className="bg-[#0b1322] border border-sky-500/20 rounded-[24px] p-6 sm:p-8 md:p-10 text-start shadow-xl flex flex-col items-start">
        {heroBadge && (
          <span className="mb-3 px-3.5 py-1 rounded-full text-xs font-bold bg-sky-950 text-sky-300 border border-sky-400/30">
            {heroBadge}
          </span>
        )}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-white">{section.title?.[currentLang] || section.title?.en}</h2>
        <div className="text-slate-200 max-w-none mb-6 text-start text-sm sm:text-base leading-relaxed w-full">
          {subtitleContent && <PortableText value={subtitleContent} components={portableTextComponents} />}
        </div>
        {heroBtnText && (
          <Link
            href={heroBtnUrl}
            title={heroBtnText}
            aria-label={heroBtnText}
            className="mb-6 px-6 py-3.5 bg-gradient-to-r from-[#0284c7] to-[#2563eb] hover:from-[#0369a1] hover:to-[#1d4ed8] text-white font-bold rounded-2xl transition-all shadow-lg flex items-center gap-3 cursor-pointer text-sm sm:text-base"
          >
            <span>{heroBtnText}</span>
          </Link>
        )}
        {videoUrl ? (
          <div className="relative w-full h-[260px] sm:h-[350px] md:h-[430px] rounded-2xl overflow-hidden mt-1 shadow-2xl bg-black">
            <video src={videoUrl} autoPlay loop muted playsInline className="w-full h-full object-cover" />
          </div>
        ) : resolvedHeroImage ? (
          <div className="relative w-full h-[260px] sm:h-[350px] md:h-[430px] rounded-2xl overflow-hidden mt-1 shadow-2xl">
            <Image src={resolvedHeroImage} alt={`${heroAltTitle} - ${BRAND_NAME} Hurghada`} title={heroAltTitle} fill sizes="100vw" className="object-cover" />
          </div>
        ) : null}
      </div>
    );
  }

  if (section._type === 'sliderSection') {
    const sliderTitle = section.sectionTitle?.[currentLang] || section.sectionTitle?.en;
    return (
      <div key={index} className="space-y-6">
        {sliderTitle && <h2 className="text-2xl sm:text-3xl font-bold text-start text-white">{sliderTitle}</h2>}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {section.slides?.map((slide: any, sIdx: number) => {
            const captionText = slide.caption?.[currentLang] || slide.caption?.en || pageName;
            const slideHref = slide.slideUrl?.[currentLang] || slide.slideUrl?.en;
            return (
              <div key={sIdx} className="bg-[#0b1322] border border-sky-500/20 rounded-2xl overflow-hidden shadow-lg group">
                {slide.imageUrl && (
                  <div className="relative aspect-video w-full overflow-hidden">
                    <Image src={slide.imageUrl} alt={`${captionText} - ${BRAND_NAME}`} title={captionText} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                )}
                {captionText && (
                  <div className="p-4 flex items-center justify-between">
                    <span className="font-semibold text-white text-sm">{captionText}</span>
                    {slideHref && (
                      <Link href={formatUrl(slideHref, '#')} title={captionText} aria-label={captionText} className="text-xs text-sky-400 hover:underline">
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

  if (section._type === 'gridCardsSection') {
    return (
      <div key={index} className="space-y-6">
        {(section.sectionTitle?.[currentLang] || section.sectionTitle?.en) && (
          <h2 className="text-2xl sm:text-3xl font-bold text-start mb-6 text-white">{section.sectionTitle?.[currentLang] || section.sectionTitle?.en}</h2>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {section.cards?.map((card: any, cIdx: number) => {
            const resolvedTitle =
              card.linkedTitle?.[currentLang] ||
              card.linkedTitle?.en ||
              card.cardTitle?.[currentLang] ||
              card.cardTitle?.en ||
              pageName ||
              `${BRAND_NAME} Hurghada`;
            const cardBtnText = card.cardCtaText?.[currentLang] || card.cardCtaText?.en || 'View Packages';
            const cardBtnUrl = formatUrl(card.cardCtaUrl?.[currentLang] || card.cardCtaUrl?.en, card.linkedSlug || card.serviceSlug || '#');
            const cardDescContent = card.cardDesc?.[currentLang] || card.cardDesc?.en;
            const displayPrice = card.linkedPrice
              ? `€${card.linkedPrice}`
              : card.servicePrice
              ? `€${card.servicePrice}`
              : basePriceEur
              ? `€${basePriceEur}`
              : card.priceText || null;
            const hasCta = !!cardBtnText;
            const showAi = card.showAiGuide !== false;
            const showWa = card.showWhatsApp !== false;
            const modalId = `wa-modal-${index}-${cIdx}`;
            const displayFeatures = (card.features || []).slice(0, 4);

            return (
              <div
                key={cIdx}
                className="bg-[#0b1120] border border-sky-500/20 rounded-[20px] sm:rounded-[24px] p-4 sm:p-5 flex flex-col justify-between shadow-lg text-start relative group hover:border-sky-400/50 transition-all duration-300"
              >
                <input type="checkbox" id={modalId} className="peer hidden" />
                <div>
                  {card.cardImageUrl && (
                    <div className="relative aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden mb-3.5">
                      <Image
                        src={card.cardImageUrl}
                        alt={`${resolvedTitle} - ${BRAND_NAME} Hurghada`}
                        title={resolvedTitle}
                        fill
                        priority={cIdx === 0}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {card.badgeText && (
                        <div className="absolute top-2.5 left-2.5 z-10 bg-sky-500 text-slate-950 font-bold px-2.5 py-1 rounded-full text-[11px] shadow-md flex items-center gap-1">
                          {card.badgeEmoji && <span className="text-xs leading-none">{card.badgeEmoji}</span>}
                          <span>{card.badgeText}</span>
                        </div>
                      )}
                      {displayPrice && (
                        <div className="absolute top-2.5 right-2.5 z-10 bg-slate-950/85 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full text-center shadow-lg flex items-center gap-1.5">
                          <span className="text-[9px] text-slate-300 uppercase tracking-wider font-semibold">From</span>
                          <span className="text-xs sm:text-sm font-black text-sky-300">{displayPrice}</span>
                        </div>
                      )}
                    </div>
                  )}

                  <h2 className="text-lg sm:text-xl font-bold text-white mb-1.5 leading-snug">{resolvedTitle}</h2>
                  <div className="flex items-center gap-1.5 text-sky-400 text-xs font-medium mb-2.5 w-max">
                    <span>{BRAND_NAME}</span>
                  </div>

                  {cardDescContent && (
                    <div className="text-slate-300 text-sm mb-3 leading-relaxed">
                      {Array.isArray(cardDescContent) ? (
                        <PortableText value={cardDescContent} components={portableTextComponents} />
                      ) : (
                        <p className="m-0">{String(cardDescContent)}</p>
                      )}
                    </div>
                  )}

                  {displayFeatures.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4 border-b border-white/10 pb-3.5">
                      {displayFeatures.map((feat: any, fIdx: number) =>
                        feat?.featureText ? (
                          <div key={fIdx} className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-900 border border-white/10 rounded-lg text-[11px] font-medium text-slate-200">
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
                    <div className="relative z-10 bg-[#0b1322] border border-sky-500/25 rounded-3xl shadow-2xl p-6 w-80 text-white flex flex-col items-center text-center">
                      <h3 className="text-base font-medium text-slate-100 mb-2">Select an app to open</h3>
                      <p className="text-[11px] text-slate-400 mb-6 leading-relaxed">Choose your preferred WhatsApp line to inquire directly.</p>
                      <div className="flex items-center justify-center gap-8 mb-6 w-full">
                        {WA_LINES.map((item, idx) => {
                          const msg = encodeURIComponent(`Hello, I would like to inquire about ${resolvedTitle}${displayPrice ? ` (${displayPrice})` : ''}`);
                          return (
                            <a
                              key={idx}
                              href={`https://wa.me/${item.number}?text=${msg}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Chat with ${item.label}`}
                              className="flex flex-col items-center gap-2 group cursor-pointer"
                            >
                              <div className="relative w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-[#22c55e] shadow-md">
                                <WaIcon className="w-8 h-8 text-[#22c55e]" />
                              </div>
                              <span className="text-xs font-medium text-slate-300">{item.label}</span>
                            </a>
                          );
                        })}
                      </div>
                      <label htmlFor={modalId} className="text-sky-400 hover:text-sky-300 text-sm font-semibold cursor-pointer mt-2">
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

  if (section._type === 'customHtmlSection') {
    const customTitle = section.sectionTitle?.[currentLang] || section.sectionTitle?.en;
    return (
      <div key={index} className="space-y-8 w-full pt-8">
        {customTitle && <h2 className="text-2xl sm:text-3xl font-bold text-start mb-6 text-white">{customTitle}</h2>}
        {section.htmlCode && <div className="w-full custom-html-wrapper" dangerouslySetInnerHTML={{ __html: section.htmlCode }} />}
      </div>
    );
  }

  if (section._type === 'internalLinksSection') {
    const internalTitle = section.sectionTitle?.[currentLang] || section.sectionTitle?.en;
    return (
      <div key={index} className="space-y-8 pt-12 border-t border-white/10 w-full">
        {internalTitle && <h2 className="text-2xl sm:text-3xl font-bold text-start text-white">{internalTitle}</h2>}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {section.pages?.map((page: any, pIdx: number) => {
            if (!page?.slug) return null;
            const pageUrl = `/${currentLang}/services/${page.slug}`;
            const pageTitle = typeof page.title === 'object' ? page.title?.[currentLang] || page.title?.en || 'Service' : page.title;
            return (
              <Link
                key={pIdx}
                href={pageUrl}
                title={pageTitle}
                aria-label={pageTitle}
                className="group bg-[#0b1322] border border-sky-500/20 hover:border-sky-400 rounded-2xl overflow-hidden p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 shadow-lg cursor-pointer"
              >
                <div>
                  {page.imageUrl ? (
                    <div className="relative aspect-video rounded-xl overflow-hidden mb-4 border border-white/5">
                      <Image src={page.imageUrl} alt={`${pageTitle} - ${BRAND_NAME}`} title={pageTitle} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                  ) : (
                    <div className="w-full h-32 bg-slate-800 rounded-xl mb-4 flex items-center justify-center text-slate-400 text-xs">No Image Available</div>
                  )}
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-sky-400 transition-colors">{pageTitle}</h3>
                </div>
                <div className="mt-4 flex items-center gap-2 text-sky-400 font-semibold text-sm group-hover:translate-x-1 transition-transform">
                  <span>Explore More</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    );
  }

  return null;
}

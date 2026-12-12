import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { client } from '@/sanity/lib/client';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface ServiceItem {
  slug: string;
  img: string;
  key: string;
  category: string;
}

interface SanityPriceRow {
  slug?: string;
  category?: string;
  price?: number;
}

interface LivePriceMap {
  [key: string]: number;
}

const SITE_URL = 'https://www.thelighthousee.com';
const BRAND_NAME = 'The Light House';
const PROVIDER_ID = `${SITE_URL}/#provider`;
const MAPS_URL = 'https://maps.app.goo.gl/gzKJCPirGvcorPrT7';
const SUPPORTED_LOCALES = ['en', 'de', 'fr', 'pl'] as const;
type LocaleCode = (typeof SUPPORTED_LOCALES)[number];

const SERVICES_LIST: readonly ServiceItem[] = [
  { slug: 'courses', img: '/divingcourses.webp', key: 'diving-courses', category: 'courses' },
  { slug: 'boat-trips', img: '/cruises.webp', key: 'boat-trips', category: 'trips' },
  { slug: 'daily-diving', img: '/diving.webp', key: 'diving-trips', category: 'daily' },
];

const SERVICES_QUERY = `*[_type == "flexiblePage" && isActive != false && defined(slug.current) && defined(basePriceEur) && basePriceEur > 0]{
  "slug": lower(slug.current),
  "category": pageCategory,
  "price": basePriceEur
}`;

const GEO_KEYWORDS = [
  'The Light House Diving Center',
  'The Lighthouse Hurghada',
  'Diving in Hurghada',
  'PADI courses Hurghada',
  'Daily boat diving Hurghada',
  'Long Beach Resort Hurghada diving',
  'Sahl Hasheesh diving',
  'PADI #7181 Hurghada',
  'CDWS #101289 Hurghada',
  'Red Sea diving and snorkeling Hurghada',
];

function normalizeLocale(locale: string): LocaleCode {
  return SUPPORTED_LOCALES.includes(locale as LocaleCode) ? (locale as LocaleCode) : 'en';
}

function buildPriceMap(rows: SanityPriceRow[]): LivePriceMap {
  const map: LivePriceMap = {};
  for (const row of rows) {
    if (typeof row?.price !== 'number' || !Number.isFinite(row.price) || row.price <= 0) {
      continue;
    }
    const cleanPrice = row.price;
    if (row.slug) {
      map[row.slug.trim().toLowerCase()] = cleanPrice;
    }
    if (row.category) {
      const catKey = `cat:${row.category.trim().toLowerCase()}`;
      if (!map[catKey] || cleanPrice < map[catKey]) {
        map[catKey] = cleanPrice;
      }
    }
  }
  return map;
}

async function fetchLiveServicePrices(): Promise<LivePriceMap> {
  try {
    const rows = await client.fetch<SanityPriceRow[]>(
      SERVICES_QUERY,
      {},
      { cache: 'no-store', next: { revalidate: 0 } }
    );
    if (!Array.isArray(rows)) return {};
    return buildPriceMap(rows);
  } catch (err) {
    console.error('Error fetching service prices from Sanity:', err);
    return {};
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const lang = normalizeLocale(locale);
  const t = await getTranslations({ locale: lang, namespace: 'ServicesSection' });

  const pageTitle = `${t('title')} | ${BRAND_NAME} Diving Center Hurghada (PADI #7181)`;
  const pageDescription = `${t('subtitle')} Book PADI diving courses, daily boat trips, and Red Sea excursions with ${BRAND_NAME} Diving Center at Long Beach Resort, Hurghada.`;
  const canonicalUrl = `${SITE_URL}/${lang}/services`;

  return {
    title: pageTitle,
    description: pageDescription,
    keywords: GEO_KEYWORDS,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${SITE_URL}/en/services`,
        de: `${SITE_URL}/de/services`,
        fr: `${SITE_URL}/fr/services`,
        pl: `${SITE_URL}/pl/services`,
        'x-default': `${SITE_URL}/en/services`,
      },
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: canonicalUrl,
      siteName: `${BRAND_NAME} Diving Center Hurghada`,
      images: [
        {
          url: `${SITE_URL}/diving.webp`,
          width: 1200,
          height: 630,
          alt: `${BRAND_NAME} Diving Center Hurghada Services`,
        },
      ],
      locale: lang,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDescription,
      images: [`${SITE_URL}/diving.webp`],
    },
  };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = normalizeLocale(locale);

  const [t, livePrices] = await Promise.all([
    getTranslations({ locale: lang, namespace: 'ServicesSection' }),
    fetchLiveServicePrices(),
  ]);

  const pageUrl = `${SITE_URL}/${lang}/services`;
  const sectionTitle = t('title');
  const sectionSubtitle = t('subtitle');

  const servicesGraphJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SportsActivityLocation',
        '@id': PROVIDER_ID,
        name: `${BRAND_NAME} Diving Center`,
        url: `${SITE_URL}/${lang}`,
        telephone: '+201289562737',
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
        hasCredential: [
          {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'Diving Center Accreditation',
            name: 'PADI Dive Center #7181',
            identifier: '7181',
          },
          {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'Marine & Diving Safety Accreditation',
            name: 'CDWS Accredited Center #101289',
            identifier: '101289',
          },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: BRAND_NAME, item: `${SITE_URL}/${lang}` },
          { '@type': 'ListItem', position: 2, name: sectionTitle, item: pageUrl },
        ],
      },
      {
        '@type': 'OfferCatalog',
        name: `${sectionTitle} — ${BRAND_NAME} Hurghada`,
        url: pageUrl,
        provider: { '@id': PROVIDER_ID },
        itemListElement: SERVICES_LIST.map((service) => {
          const itemTitle = t(`items.${service.key}.title`);
          const itemDesc = t(`items.${service.key}.desc`);
          const itemUrl = `${SITE_URL}/${lang}/services/${service.slug}`;
          const priceEur =
            livePrices[service.slug.toLowerCase()] ??
            livePrices[`cat:${service.category.toLowerCase()}`];

          return {
            '@type': 'Offer',
            url: itemUrl,
            ...(typeof priceEur === 'number' && priceEur > 0
              ? { price: priceEur, priceCurrency: 'EUR', availability: 'https://schema.org/InStock' }
              : {}),
            itemOffered: {
              '@type': 'Service',
              name: `${itemTitle} — ${BRAND_NAME} Hurghada`,
              description: `${itemDesc} Available at Long Beach Resort, Hurghada, Red Sea.`,
              url: itemUrl,
              areaServed: { '@type': 'Place', name: 'Hurghada, Red Sea, Egypt' },
            },
          };
        }),
      },
    ],
  };

  return (
    <main className="w-full min-h-screen bg-black text-white pt-32 pb-24 px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesGraphJsonLd) }}
      />

      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 mb-4 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-bold tracking-wider uppercase">
            {BRAND_NAME} • Long Beach Resort, Hurghada • PADI #7181 &amp; CDWS #101289
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
            {sectionTitle}
          </h1>
          <p className="text-zinc-300 text-lg max-w-2xl mx-auto">
            {sectionSubtitle}
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {SERVICES_LIST.map((service) => {
            const serviceTitle = t(`items.${service.key}.title`);
            const serviceDesc = t(`items.${service.key}.desc`);
            const seoLabel = `${serviceTitle} - ${BRAND_NAME} Diving Center Hurghada`;
            const priceEur =
              livePrices[service.slug.toLowerCase()] ??
              livePrices[`cat:${service.category.toLowerCase()}`];

            return (
              <Link
                key={service.slug}
                href={`/${lang}/services/${service.slug}`}
                title={seoLabel}
                aria-label={seoLabel}
                className="group relative h-[450px] rounded-3xl overflow-hidden border border-white/10 bg-zinc-950 shadow-2xl transition-all duration-500 hover:-translate-y-2 hover:border-sky-400/40 hover:shadow-[0_0_35px_rgba(37,99,235,0.35)] block"
              >
                <div className="absolute inset-0 w-full h-full">
                  <Image
                    src={service.img}
                    alt={seoLabel}
                    title={seoLabel}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent p-8 flex flex-col justify-end transition-colors group-hover:from-black/95 z-10">
                  {typeof priceEur === 'number' && priceEur > 0 && (
                    <p className="text-sky-300 text-sm font-extrabold mb-1.5">
                      From €{priceEur} / person
                    </p>
                  )}

                  <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-sky-400 transition-colors">
                    {serviceTitle}
                  </h2>

                  <p className="text-zinc-200 text-sm font-light mb-4 line-clamp-2">
                    {serviceDesc}
                  </p>

                  <div className="flex items-center gap-2 text-sky-400 font-semibold text-sm group-hover:translate-x-1 transition-transform rtl:group-hover:-translate-x-1">
                    <span>{t('learnMore')}</span>
                    <svg className="w-4 h-4 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}

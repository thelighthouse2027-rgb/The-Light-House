'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { client } from '@/sanity/lib/client';

interface ServiceItem {
  slug: string;
  img: string;
  key: string;
  category: string;
}

interface LivePriceMap {
  [slug: string]: number;
}

interface SanityPriceRow {
  slug?: string;
  category?: string;
  price?: number;
}

const SITE_URL = 'https://www.thelighthousee.com';
const BRAND_NAME = 'The Light House';
const PROVIDER_ID = `${SITE_URL}/#provider`;
const SERVICES_QUERY = `*[_type == "flexiblePage" && isActive != false && defined(slug.current) && defined(basePriceEur) && basePriceEur > 0]{
  "slug": lower(slug.current),
  "category": pageCategory,
  "price": basePriceEur
}`;

const SERVICES_LIST: readonly ServiceItem[] = [
  { slug: 'courses', img: '/divingcourses.webp', key: 'diving-courses', category: 'courses' },
  { slug: 'boat-trips', img: '/cruises.webp', key: 'boat-trips', category: 'trips' },
  { slug: 'daily-diving', img: '/diving.webp', key: 'diving-trips', category: 'daily' },
];

function buildPriceMap(rows: SanityPriceRow[]): LivePriceMap {
  const map: LivePriceMap = {};
  for (const r of rows) {
    if (typeof r?.price !== 'number' || !Number.isFinite(r.price) || r.price <= 0) {
      continue;
    }
    const cleanPrice = r.price;
    if (r.slug) {
      map[r.slug.trim().toLowerCase()] = cleanPrice;
    }
    if (r.category) {
      const catKey = `cat:${r.category.trim().toLowerCase()}`;
      if (!map[catKey] || cleanPrice < map[catKey]) {
        map[catKey] = cleanPrice;
      }
    }
  }
  return map;
}

export default function Services({ locale }: { locale: string }) {
  const t = useTranslations('ServicesSection');
  const [livePrices, setLivePrices] = useState<LivePriceMap>({});

  useEffect(() => {
    let active = true;

    client
      .fetch<SanityPriceRow[]>(
        SERVICES_QUERY,
        {},
        { cache: 'no-store', next: { revalidate: 0 } }
      )
      .then((rows) => {
        if (!active || !Array.isArray(rows)) return;
        setLivePrices(buildPriceMap(rows));
      })
      .catch((err) => {
        console.error('Error loading live service prices:', err);
      });

    return () => {
      active = false;
    };
  }, []);

  const sectionTitle = t('title');
  const sectionSubtitle = t('subtitle');

  const catalogJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    name: `${BRAND_NAME} Hurghada Diving & Snorkeling Services`,
    provider: { '@id': PROVIDER_ID },
    itemListElement: SERVICES_LIST.map((item) => {
      const itemTitle = t(`items.${item.key}.title`);
      const itemDesc = t(`items.${item.key}.desc`);
      const itemUrl = `${SITE_URL}/${locale}/services/${item.slug}`;
      const priceEur =
        livePrices[item.slug.toLowerCase()] ??
        livePrices[`cat:${item.category.toLowerCase()}`];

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
  };

  return (
    <section
      aria-labelledby="services-section-heading"
      className="py-24 px-6 max-w-7xl mx-auto bg-black"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(catalogJsonLd) }}
      />

      <header className="text-center mb-16">
        <h2
          id="services-section-heading"
          className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight"
        >
          {sectionTitle}
        </h2>
        <p className="text-zinc-100 text-lg max-w-xl mx-auto">
          {sectionSubtitle}
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {SERVICES_LIST.map((item) => {
          const itemTitle = t(`items.${item.key}.title`);
          const itemDesc = t(`items.${item.key}.desc`);
          const seoLabel = `${itemTitle} - ${BRAND_NAME} Diving Center Hurghada`;
          const priceEur =
            livePrices[item.slug.toLowerCase()] ??
            livePrices[`cat:${item.category.toLowerCase()}`];

          return (
            <Link
              key={item.slug}
              href={`/${locale}/services/${item.slug}`}
              title={seoLabel}
              aria-label={seoLabel}
              className="group relative h-[440px] rounded-3xl overflow-hidden border border-white/10 bg-zinc-950 shadow-2xl transition duration-500 hover:-translate-y-3 hover:shadow-[0_0_35px_rgba(37,99,235,0.35)] block"
            >
              <div className="absolute inset-0">
                <Image
                  src={item.img}
                  alt={seoLabel}
                  title={seoLabel}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-6 flex flex-col justify-end group-hover:from-black/95 z-10">
                {typeof priceEur === 'number' && priceEur > 0 && (
                  <p className="text-sky-300 text-sm font-extrabold mb-1.5">
                    From €{priceEur} / person
                  </p>
                )}

                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                  {itemTitle}
                </h3>

                <p className="text-zinc-100 text-sm font-light mb-4 line-clamp-2">
                  {itemDesc}
                </p>

                <div className="inline-flex items-center gap-2 text-blue-400 font-semibold text-sm group-hover:gap-3 transition-all">
                  <span>{t('learnMore')}</span>
                  <span className="rtl:rotate-180 transition-transform" aria-hidden="true">
                    →
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

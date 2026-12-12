'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';

const SITE_URL = 'https://www.thelighthousee.com';
const BRAND_NAME = 'The Light House';
const PROVIDER_ID = `${SITE_URL}/#provider`;
const MAPS_URL = 'https://maps.app.goo.gl/gzKJCPirGvcorPrT7';

interface CourseSlideItem {
  slug?: string;
  title?: string;
  desc?: string;
  img: string;
  price?: number | string;
}

interface DivingCoursesSliderProps {
  data?: CourseSlideItem[];
  locale: string;
  exploreText: string;
  featuredText: string;
  heading: string;
  headingHighlight: string;
  subtitle: string;
}

function buildCoursesGraph(
  items: CourseSlideItem[],
  locale: string,
  listTitle: string
) {
  const safeLocale = locale || 'en';
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SportsActivityLocation',
        '@id': PROVIDER_ID,
        name: `${BRAND_NAME} Diving Center`,
        url: `${SITE_URL}/${safeLocale}`,
        hasMap: MAPS_URL,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Long Beach Resort, Sahl Hasheesh Road',
          addressLocality: 'Hurghada',
          addressRegion: 'Red Sea Governorate',
          addressCountry: 'EG',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 27.0831464,
          longitude: 33.8600943,
        },
      },
      {
        '@type': 'ItemList',
        name: `${listTitle} — ${BRAND_NAME} Hurghada (PADI #7181 & CDWS #101289)`,
        numberOfItems: items.length,
        itemListElement: items.map((course, idx) => {
          const courseName = course.title || `Diving Course ${idx + 1}`;
          const courseUrl = course.slug
            ? `${SITE_URL}/${safeLocale}/services/${course.slug}`
            : `${SITE_URL}/${safeLocale}/services`;
          const numericPrice =
            typeof course.price === 'number'
              ? course.price
              : Number(String(course.price || '').replaceAll(/[^0-9.]/g, ''));

          return {
            '@type': 'ListItem',
            position: idx + 1,
            url: courseUrl,
            item: {
              '@type': 'Course',
              name: `${courseName} — ${BRAND_NAME} Hurghada`,
              description:
                course.desc ||
                `${courseName} at ${BRAND_NAME} Diving Center, Long Beach Resort, Hurghada, Red Sea.`,
              url: courseUrl,
              provider: { '@id': PROVIDER_ID },
              ...(Number.isFinite(numericPrice) && numericPrice > 0
                ? {
                    offers: {
                      '@type': 'Offer',
                      price: numericPrice,
                      priceCurrency: 'EUR',
                      availability: 'https://schema.org/InStock',
                      url: courseUrl,
                    },
                  }
                : {}),
            },
          };
        }),
      },
    ],
  };
}

export default function DivingCoursesSlider({
  data = [],
  locale,
  exploreText,
  featuredText,
  heading,
  headingHighlight,
  subtitle,
}: DivingCoursesSliderProps) {
  const router = useRouter();
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const itemsCount = data.length;
  const fullHeading = `${heading} ${headingHighlight}`.trim();

  useEffect(() => {
    if (isPaused || itemsCount === 0) return;

    const interval = setInterval(() => {
      setActive((prev) => (prev >= itemsCount - 1 ? 0 : prev + 1));
    }, 4500);

    return () => clearInterval(interval);
  }, [itemsCount, isPaused]);

  if (itemsCount === 0) {
    return (
      <section className="py-24 px-6 max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
          {heading} <span className="text-sky-400">{headingHighlight}</span>
        </h2>
        <div className="text-zinc-400 py-10">لا توجد كورسات مضافة حالياً.</div>
      </section>
    );
  }

  const handleCardSelect = (index: number, slug?: string) => {
    if (active !== index) {
      setActive(index);
      return;
    }
    if (slug) {
      router.push(`/${locale}/services/${slug}`);
    }
  };

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildCoursesGraph(data, locale, fullHeading)),
        }}
      />

      <div className="text-center mb-16">
        <span className="inline-block px-3.5 py-1 mb-3 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-bold uppercase tracking-wider">
          {BRAND_NAME} • Long Beach Resort, Hurghada • PADI #7181
        </span>
        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 tracking-tight">
          {heading} <span className="text-sky-400">{headingHighlight}</span>
        </h2>
        <p className="text-zinc-400 text-lg max-w-xl mx-auto">
          {subtitle}
        </p>
      </div>

      <div
        className="flex flex-col md:flex-row w-full h-[850px] md:h-[650px] gap-2 md:gap-3"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        {data.map((item, index) => {
          const isActive = active === index;
          const imageText = item.title || `${BRAND_NAME} Hurghada Course`;
          const description = item.desc;
          const cardKey = item.slug ? `${item.slug}-${index}` : `${imageText}-${index}`;
          const detailsHref = item.slug ? `/${locale}/services/${item.slug}` : `/${locale}/services`;

          return (
            <div
              key={cardKey}
              className={`relative overflow-hidden rounded-2xl md:rounded-[2rem] transition-all duration-[800ms] ease-[cubic-bezier(0.25,1,0.5,1)] ${
                isActive
                  ? 'flex-[4] md:flex-[5] shadow-[0_0_40px_rgba(37,99,235,0.25)]'
                  : 'flex-[1] opacity-70 hover:opacity-100 hover:flex-[1.2]'
              }`}
            >
              <button
                type="button"
                aria-pressed={isActive}
                aria-label={`${imageText} - ${BRAND_NAME} Hurghada`}
                onClick={() => handleCardSelect(index, item.slug)}
                className="relative w-full h-full block text-left cursor-pointer focus:outline-none"
              >
                <Image
                  src={item.img}
                  alt={`${imageText} - ${BRAND_NAME} Hurghada`}
                  title={imageText}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 400px"
                  quality={80}
                  className={`object-cover transition-transform duration-[1200ms] ${
                    isActive ? 'scale-105' : 'scale-100 grayscale-[40%]'
                  }`}
                  priority={index === 0}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-700 z-10" />
              </button>

              <div className="absolute z-20 bottom-0 left-0 w-full h-full flex flex-col justify-end p-5 md:p-8 pointer-events-none">
                <div
                  className={`transition-all duration-[800ms] delay-100 ${
                    isActive
                      ? 'translate-y-0 opacity-100 pointer-events-auto'
                      : 'translate-y-8 opacity-0 pointer-events-none'
                  }`}
                >
                  <div className="hidden md:inline-block px-3 py-1 mb-4 rounded-full bg-blue-600/20 border border-blue-500/50 backdrop-blur-md">
                    <span className="text-sky-300 text-xs font-bold uppercase tracking-wider">
                      {featuredText}
                    </span>
                  </div>

                  <h3 className="text-xl md:text-3xl lg:text-4xl font-extrabold text-white mb-2 md:mb-3 drop-shadow-lg leading-tight">
                    {imageText}
                  </h3>

                  {description && (
                    <p className="hidden md:block text-zinc-300 text-sm font-light max-w-sm drop-shadow-md leading-relaxed line-clamp-3">
                      {description}
                    </p>
                  )}

                  <div className="mt-3 md:mt-6">
                    <Link
                      href={detailsHref}
                      title={`${exploreText} - ${imageText}`}
                      aria-label={`${exploreText} - ${imageText}`}
                      className="inline-block px-5 py-2 md:px-8 md:py-3 bg-white/10 hover:bg-blue-600 border border-white/20 hover:border-blue-500 backdrop-blur-md rounded-xl md:rounded-2xl text-white text-xs md:text-sm font-bold transition-all duration-300 cursor-pointer shadow-[0_0_15px_rgba(37,99,235,0.2)]"
                    >
                      {exploreText}
                    </Link>
                  </div>
                </div>

                {!isActive && (
                  <div className="absolute inset-0 flex flex-col items-center justify-between p-4 z-20">
                    <span className="text-white/60 font-mono text-xs font-bold tracking-widest bg-white/10 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
                      0{index + 1}
                    </span>
                    <div className="w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.9)] animate-pulse mb-4" />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

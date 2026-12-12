'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useTranslations } from 'next-intl';

const SITE_URL = 'https://www.thelighthousee.com';
const BRAND_NAME = 'The Light House';
const PROVIDER_ID = `${SITE_URL}/#provider`;
const MAPS_URL = 'https://maps.app.goo.gl/gzKJCPirGvcorPrT7';

interface AboutSectionProps {
  locale: string;
}

function buildAboutSectionJsonLd(locale: string, sectionTitle: string, sectionDesc: string) {
  const safeLocale = locale || 'en';
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SportsActivityLocation',
        '@id': PROVIDER_ID,
        name: `${BRAND_NAME} Diving Center`,
        url: `${SITE_URL}/${safeLocale}`,
        telephone: '+201289562737',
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
        '@type': 'WebPageElement',
        name: `${sectionTitle} — ${BRAND_NAME} Hurghada`,
        description: sectionDesc,
        about: { '@id': PROVIDER_ID },
      },
    ],
  };
}

export default function AboutSection({ locale }: AboutSectionProps) {
  const t = useTranslations('AboutSection');
  const titleText = t('title');
  const descText = t('description');

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto overflow-hidden bg-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildAboutSectionJsonLd(locale, titleText, descText)),
        }}
      />

      <div className="flex flex-col lg:flex-row items-center gap-16">
        <div className="w-full lg:w-1/2 relative group">
          <div className="relative aspect-[3/4] w-full max-w-md mx-auto rounded-[2.5rem] overflow-hidden border border-white/10 shadow-[0_30px_60px_rgba(37,99,235,0.15)] transition-all duration-700 group-hover:shadow-[0_40px_80px_rgba(37,99,235,0.3)] group-hover:-translate-y-2">
            <Image
              src="/aboutus.webp"
              alt={`${BRAND_NAME} Diving Center — Long Beach Resort, Hurghada`}
              title={`${BRAND_NAME} Diving Center Hurghada`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
              className="object-cover transition-transform duration-1000 group-hover:scale-110"
              priority={false}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-60 pointer-events-none" />
          </div>

          <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-blue-600/20 blur-3xl rounded-full pointer-events-none" />
          <div className="absolute -top-8 -left-8 w-40 h-40 bg-sky-500/15 blur-3xl rounded-full pointer-events-none" />
        </div>

        <div className="w-full lg:w-1/2 flex flex-col items-start text-start z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900/80 border border-sky-400/30 backdrop-blur-md mb-6 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
            <span className="text-sky-200 text-xs md:text-sm font-bold uppercase tracking-wider">
              {t('badge')}
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-4 tracking-tight drop-shadow-lg">
            {titleText}
          </h2>

          <h3 className="text-xl md:text-2xl text-sky-300 font-semibold mb-6">
            {t('subtitle')}
          </h3>

          <p className="text-zinc-100 text-base md:text-lg font-light leading-relaxed mb-10 max-w-xl">
            {descText}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 w-full max-w-xl">
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-zinc-900/80 border border-blue-600/40 backdrop-blur-sm shadow-[0_0_20px_rgba(37,99,235,0.2)] hover:shadow-[0_0_30px_rgba(37,99,235,0.4)] hover:border-sky-400 transition-all duration-300">
              <span className="text-2xl" aria-hidden="true">🌊</span>
              <span className="text-white font-medium text-sm">{t('stats.experience')}</span>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-zinc-900/80 border border-blue-600/40 backdrop-blur-sm shadow-[0_0_20px_rgba(37,99,235,0.2)] hover:shadow-[0_0_30px_rgba(37,99,235,0.4)] hover:border-sky-400 transition-all duration-300">
              <span className="text-2xl" aria-hidden="true">🤿</span>
              <span className="text-white font-medium text-sm">{t('stats.team')}</span>
            </div>
          </div>

          <Link
            href={`/${locale}/about`}
            title={t('exploreBtn')}
            aria-label={t('exploreBtn')}
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold rounded-2xl transition-all duration-300 shadow-[0_0_25px_rgba(37,99,235,0.4)] hover:shadow-[0_0_40px_rgba(37,99,235,0.7)] hover:-translate-y-1 flex items-center gap-3 cursor-pointer"
          >
            <span>{t('exploreBtn')}</span>
            <svg className="w-5 h-5 rtl:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}

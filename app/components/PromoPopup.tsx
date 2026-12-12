'use client';

import { useState, useEffect } from 'react';

const SITE_URL = 'https://www.thelighthousee.com';
const BRAND_NAME = 'The Light House';
const PROVIDER_ID = `${SITE_URL}/#provider`;
const MAPS_URL = 'https://maps.app.goo.gl/gzKJCPirGvcorPrT7';
const SUPPORTED_LOCALES = ['en', 'de', 'fr', 'pl'] as const;
type LocaleCode = (typeof SUPPORTED_LOCALES)[number];

interface LocalizedString {
  en?: string;
  de?: string;
  fr?: string;
  pl?: string;
}

interface PromoPopupData {
  isActive?: boolean;
  title?: LocalizedString;
  description?: LocalizedString;
  discountBadge?: LocalizedString;
  ctaText?: LocalizedString;
  ctaLink?: string;
  imageUrl?: string;
}

interface PromoPopupProps {
  data: PromoPopupData | null;
  locale: string;
}

function normalizeLocale(locale: string): LocaleCode {
  return SUPPORTED_LOCALES.includes(locale as LocaleCode) ? (locale as LocaleCode) : 'en';
}

function buildPopupJsonLd(
  lang: LocaleCode,
  title?: string,
  description?: string,
  ctaLink?: string
) {
  const offerName = title || `${BRAND_NAME} Diving Center Hurghada Special Offer`;
  const offerDesc =
    description ||
    `Special diving and snorkeling offer at ${BRAND_NAME} Diving Center, Long Beach Resort, Hurghada, Red Sea (PADI #7181 & CDWS #101289).`;

  return {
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
          addressCountry: 'EG',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 27.0831464,
          longitude: 33.8600943,
        },
      },
      {
        '@type': 'Offer',
        name: offerName,
        description: offerDesc,
        priceCurrency: 'EUR',
        availability: 'https://schema.org/InStock',
        url: ctaLink || `${SITE_URL}/${lang}/services`,
        seller: { '@id': PROVIDER_ID },
      },
    ],
  };
}

export default function PromoPopup({ data, locale }: PromoPopupProps) {
  const [isVisible, setIsVisible] = useState(false);
  const hasValidData = Boolean(data && data.isActive !== false && data.imageUrl);

  useEffect(() => {
    if (!hasValidData) {
      setIsVisible(false);
      return;
    }

    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 400);

    return () => clearTimeout(timer);
  }, [hasValidData, data]);

  if (!hasValidData || !isVisible || !data?.imageUrl) {
    return null;
  }

  const lang = normalizeLocale(locale);
  const title = data.title?.[lang] || data.title?.en;
  const description = data.description?.[lang] || data.description?.en;
  const badge = data.discountBadge?.[lang] || data.discountBadge?.en;
  const ctaText = data.ctaText?.[lang] || data.ctaText?.en;
  const imageAltTitle = title ? `${title} - ${BRAND_NAME} Hurghada` : `${BRAND_NAME} Hurghada Offer`;
  const isExternalLink = Boolean(data.ctaLink && data.ctaLink.startsWith('http'));

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={imageAltTitle}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 backdrop-blur-md p-4"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildPopupJsonLd(lang, title, description, data.ctaLink)),
        }}
      />

      <div className="relative bg-[#0b0f19] border border-sky-500/35 rounded-2xl shadow-[0_0_50px_rgba(37,99,235,0.3)] max-w-lg w-full overflow-hidden flex flex-col">
        <button
          type="button"
          onClick={() => setIsVisible(false)}
          title="Close"
          aria-label="إغلاق"
          className="absolute top-3 right-3 z-20 bg-black/75 hover:bg-black text-white w-9 h-9 rounded-full flex items-center justify-center transition-colors font-bold shadow-lg cursor-pointer"
        >
          ✕
        </button>

        <div className="w-full h-60 md:h-72 relative bg-slate-900">
          <img
            src={data.imageUrl}
            alt={imageAltTitle}
            title={imageAltTitle}
            className="w-full h-full object-cover"
          />
          {badge && (
            <div className="absolute top-3 left-3 bg-gradient-to-r from-blue-600 to-sky-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
              {badge}
            </div>
          )}
        </div>

        <div className="p-6 text-center flex flex-col items-center gap-3">
          {title && (
            <h3 className="text-xl md:text-2xl font-bold text-white">
              {title}
            </h3>
          )}
          {description && (
            <p className="text-slate-300 text-sm leading-relaxed">
              {description}
            </p>
          )}
          {data.ctaLink && ctaText && (
            <a
              href={data.ctaLink}
              title={ctaText}
              aria-label={ctaText}
              {...(isExternalLink ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="mt-2 inline-block bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold py-2.5 px-7 rounded-full transition-transform hover:scale-105 shadow-md text-sm cursor-pointer"
            >
              {ctaText}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

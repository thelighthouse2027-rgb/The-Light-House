import type { Metadata } from 'next';
import '@/app/globals.css';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import AIChatWidget from '@/app/components/AIChatWidget';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

const DOMAIN = 'https://www.thelighthousee.com';
const BRAND_NAME = 'The Light House';
const PROVIDER_ID = `${DOMAIN}/#provider`;
const WEBSITE_ID = `${DOMAIN}/#website`;
const DEFAULT_OG_IMAGE = `${DOMAIN}/images/hero-bg.jpg`;
const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/gzKJCPirGvcorPrT7';

const SOCIAL_PROFILES = [
  GOOGLE_MAPS_URL,
  'https://g.page/r/Ce5BwiKcBEpPEBM/review',
  'https://www.padi.com/dive-center/egypt/the-lighthouse-diving-center/',
  'https://www.cdws.travel/members/safari-boats/hurghada/thelighthouse/7181',
  'https://www.tripadvisor.com/Attraction_Review-g27118717-d34863356-Reviews-The_Light_House_Diving_Center-Hurghada_1_Hurghada_Red_Sea_and_Sinai.html',
  'https://www.facebook.com/profile.php?id=61594850792813',
  'https://www.instagram.com/thelighthouse_hurghada/',
  'https://www.tiktok.com/@thelighthouse_hurghada',
];

const ALTERNATE_BRAND_NAMES = [
  'The Light House Diving Center',
  'The Light House Hurghada',
  'The Light House Diving & Safari Center',
  'The Lighthouse',
  'The Lighthouse Hurghada',
  'The Lighthouse Diving',
  'The Lighthouse Diving Center',
  'The Lighthouse Diving Centre',
  'The Lighthouse Diving Hurghada',
  'The Lighthouse Diving Center Hurghada',
  'The Lighthouse Dive Center',
  'The Lighthouse Dive Center Hurghada',
  'The Lighthouse Center',
  'The Light House Center',
  'Center Lighthouse',
  'Centre Lighthouse',
  'Dive Center Lighthouse',
  'Diving Center Lighthouse',
  'Light diver Hurghada',
  'light Hurghada',
  'lighthouse',
  'lighthouse diving',
  'lighthouse Hurghada',
  'Hurghada lighthouse',
  'Diving lighthouse',
  'lighthouse diving center',
  'Hurghada diving center lighthouse',
  'Dahab lighthouse center',
  'The Light House Tauchbasis Hurghada',
  'The Light House Centre de Plongée Hurghada',
  'The Light House Centrum Nurkowe Hurghada',
];

const MASTER_KEYWORDS = [
  // Brand & Lighthouse variations
  'The Light House',
  'The Light House Hurghada',
  'The Light House Diving Center',
  'The Lighthouse',
  'The Lighthouse Hurghada',
  'The Lighthouse Diving Center',
  'The Lighthouse Diving Hurghada',
  'The Lighthouse Center',
  'The Light House Center',
  'Center Lighthouse',
  'Dive Center Lighthouse',
  'Diving Center Hurghada Lighthouse',
  'Hurghada Lighthouse',
  'lighthouse',
  'lighthouse Hurghada',
  'lighthouse diving',
  'Diving Lighthouse',
  'light Hurghada',
  'light diver Hurghada',
  'Dahab lighthouse center',

  // Diving in Hurghada & certifications
  'diving in Hurghada',
  'Diving Hurghada',
  'Scuba Diving Hurghada',
  'Scuba Diving in Hurghada',
  'diving center',
  'Diving Center Hurghada',
  'Best Diving Center in Hurghada',
  'PADI Diving Center Hurghada 7181',
  'CDWS Diving Center Hurghada 101289',
  'PADI Open Water Course Hurghada',
  'PADI Advanced Open Water Hurghada',
  'PADI Rescue Diver Hurghada',
  'PADI Divemaster Hurghada',
  'Introductory Diving Hurghada',
  'Daily Boat Diving Hurghada',
  'House Reef Shore Dives Long Beach Resort',
  'Long Beach Resort Hurghada Diving',
  'Sahl Hasheesh Diving Center',
  'Sahl Hasheesh Diving & Snorkeling',
  'Dolphin House Snorkeling Hurghada',
  'Red Sea Sea Safari Hurghada',
  'Red Sea Sea Safari & Water Sports',
  'Wreck Diving Hurghada Thistlegorm',
  'Salem Express & Abu Nuhas Wreck Diving',
  'Red Sea Diving Egypt',

  // German (DE)
  'Tauchen in Hurghada',
  'Tauchen Hurghada',
  'Tauchbasis Hurghada',
  'Tauchschule Hurghada',
  'Beste Tauchbasis Hurghada',
  'PADI Tauchkurse Hurghada 7181',
  'CDWS Tauchbasis Hurghada 101289',
  'Open Water Diver Hurghada',
  'Schnuppertauchen Hurghada',
  'Tagestouren Tauchen Hurghada',
  'lighthouse Tauchen Hurghada',
  'Hurghada lighthouse Tauchen',
  'light Hurghada Tauchen',
  'Long Beach Resort Hurghada Tauchen',
  'Sahl Hasheesh Tauchen',
  'Dolphin House Hurghada Schnorcheln',
  'Bootstour Rotes Meer Hurghada',
  'Wracktauchen Rotes Meer Thistlegorm',
  'Rotes Meer Tauchen Ägypten',

  // French (FR)
  'plongée à Hurghada',
  'Plongée Hurghada',
  'Centre de plongée Hurghada',
  'Plongée sous-marine Hurghada',
  'Meilleur centre de plongée Hurghada',
  'Cours PADI Hurghada 7181',
  'Centre CDWS Hurghada 101289',
  'Open Water Diver Hurghada',
  'Baptême de plongée Hurghada',
  'Sortie bateau plongée Hurghada',
  'lighthouse plongée Hurghada',
  'Hurghada lighthouse plongée',
  'light Hurghada plongée',
  'Long Beach Resort Hurghada Plongée',
  'Sahl Hasheesh Plongée',
  'Dolphin House Hurghada Snorkeling',
  'Excursion bateau Mer Rouge Hurghada',
  'Plongée épaves Mer Rouge Thistlegorm',
  'Plongée Mer Rouge Égypte',

  // Polish (PL)
  'nurkowanie w Hurghadzie',
  'Nurkowanie Hurghada',
  'Centrum nurkowe Hurghada',
  'Szkoła nurkowania Hurghada',
  'Najlepsze centrum nurkowe Hurghada',
  'Kursy PADI Hurghada 7181',
  'Centrum CDWS Hurghada 101289',
  'Kurs Open Water Diver Hurghada',
  'Nurkowanie próbne Hurghada',
  'Nurkowanie z łodzi Hurghada',
  'lighthouse nurkowanie Hurghada',
  'Hurghada lighthouse nurkowanie',
  'light Hurghada nurkowanie',
  'Long Beach Resort Hurghada Nurkowanie',
  'Sahl Hasheesh Nurkowanie',
  'Dolphin House Hurghada Snorkeling',
  'Rejsy statkiem Morze Czerwone Hurghada',
  'Nurkowanie wrakowe Thistlegorm',
  'Nurkowanie Morze Czerwone Egipt',
];

const SUPPORTED_LOCALES = ['en', 'de', 'fr', 'pl'] as const;
type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

const normalizeLocale = (locale: string): SupportedLocale =>
  (SUPPORTED_LOCALES as readonly string[]).includes(locale) ? (locale as SupportedLocale) : 'en';

const LOCALE_SEO_CONFIG: Record<
  SupportedLocale,
  { defaultTitle: string; titleTemplate: string; description: string; siteName: string }
> = {
  en: {
    defaultTitle: 'Diving in Hurghada | The Light House, Hurghada Lighthouse & Dive Center Lighthouse',
    titleTemplate: '%s | The Light House Diving Center Hurghada',
    description:
      'Diving in Hurghada at The Light House (The Lighthouse / Hurghada lighthouse / lighthouse diving / light Hurghada / The Lighthouse Center) — Independent PADI (#7181) & CDWS (#101289) diving center at Long Beach Resort, Sahl Hasheesh Road, Hurghada. Book daily boat diving, PADI courses, Dolphin House snorkeling, wreck dives, and Red Sea sea safaris.',
    siteName: 'The Light House Diving Center Hurghada',
  },
  de: {
    defaultTitle: 'Tauchen in Hurghada | The Light House, Hurghada Lighthouse & Tauchbasis',
    titleTemplate: '%s | The Light House Tauchcenter Hurghada',
    description:
      'Tauchen in Hurghada bei The Light House (The Lighthouse / Hurghada lighthouse / lighthouse diving / light Hurghada / The Lighthouse Center) — Unabhängiges PADI (#7181) & CDWS (#101289) Tauchcenter im Long Beach Resort, Sahl Hasheesh Road, Hurghada. PADI Tauchkurse, Dolphin House Schnorcheln, Wracktauchen & Bootssafaris.',
    siteName: 'The Light House Tauchcenter Hurghada',
  },
  fr: {
    defaultTitle: 'Plongée à Hurghada | The Light House, Hurghada Lighthouse & Centre de Plongée',
    titleTemplate: '%s | The Light House Centre de Plongée Hurghada',
    description:
      'Plongée à Hurghada avec The Light House (The Lighthouse / Hurghada lighthouse / lighthouse diving / light Hurghada / The Lighthouse Center) — Centre indépendant PADI (#7181) & CDWS (#101289) au Long Beach Resort, route de Sahl Hasheesh, Hurghada. Cours PADI, snorkeling Dolphin House, plongée sur épaves et sorties bateau.',
    siteName: 'The Light House Centre de Plongée Hurghada',
  },
  pl: {
    defaultTitle: 'Nurkowanie w Hurghadzie | The Light House, Hurghada Lighthouse & Centrum Nurkowe',
    titleTemplate: '%s | The Light House Centrum Nurkowe Hurghada',
    description:
      'Nurkowanie w Hurghadzie z The Light House (The Lighthouse / Hurghada lighthouse / lighthouse diving / light Hurghada / The Lighthouse Center) — Niezależne centrum nurkowe PADI (#7181) i CDWS (#101289) w Long Beach Resort, Sahl Hasheesh Road, Hurghada. Kursy PADI, snorkeling Dolphin House, nurkowanie wrakowe i rejsy łodzią.',
    siteName: 'The Light House Centrum Nurkowe Hurghada',
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const currentLang = normalizeLocale(locale);
  const seo = LOCALE_SEO_CONFIG[currentLang];
  const canonicalUrl = `${DOMAIN}/${currentLang}`;

  return {
    metadataBase: new URL(DOMAIN),
    title: { default: seo.defaultTitle, template: seo.titleTemplate },
    description: seo.description,
    keywords: MASTER_KEYWORDS,
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    verification: { google: 'uTh7j9DgOVKNqb3Iv--B4MSk3gY9u_G5XlSTZ-ArhhU' },
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${DOMAIN}/en`,
        de: `${DOMAIN}/de`,
        fr: `${DOMAIN}/fr`,
        pl: `${DOMAIN}/pl`,
        'x-default': `${DOMAIN}/en`,
      },
    },
    openGraph: {
      title: seo.defaultTitle,
      description: seo.description,
      url: canonicalUrl,
      siteName: seo.siteName,
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: `${BRAND_NAME} Diving Center Hurghada - Long Beach Resort`,
        },
      ],
      locale: currentLang,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.defaultTitle,
      description: seo.description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const currentLang = normalizeLocale(locale);
  const seo = LOCALE_SEO_CONFIG[currentLang];
  const messages = await getMessages();

  const areas = [
    ['Place', 'Hurghada'],
    ['Place', 'Long Beach Resort'],
    ['Place', 'Sahl Hasheesh'],
    ['Place', 'Giftun Island'],
    ['Place', 'Abu Ramada'],
    ['Place', 'Red Sea'],
    ['Country', 'Egypt'],
  ];

  const globalStructuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SportsActivityLocation',
        '@id': PROVIDER_ID,
        name: BRAND_NAME,
        alternateName: ALTERNATE_BRAND_NAMES,
        description: seo.description,
        url: DOMAIN,
        telephone: '+201289562737',
        email: 'therighthouse2027@gmail.com',
        image: DEFAULT_OG_IMAGE,
        priceRange: '€€',
        paymentAccepted: 'Cash, Credit Card, Debit Card, NFC Mobile Payment',
        currenciesAccepted: 'EUR, USD, EGP',
        hasMap: GOOGLE_MAPS_URL,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Long Beach Resort, Sahl Hasheesh Road',
          addressLocality: 'Hurghada',
          addressRegion: 'Red Sea Governorate',
          postalCode: '84511',
          addressCountry: 'EG',
        },
        geo: { '@type': 'GeoCoordinates', latitude: 27.0831464, longitude: 33.8600943 },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: '+201289562737',
            contactType: 'customer service',
            availableLanguage: ['English', 'German', 'French', 'Polish', 'Arabic'],
          },
          {
            '@type': 'ContactPoint',
            telephone: '+201036930803',
            contactType: 'reservations',
            url: 'https://wa.me/201036930803',
            availableLanguage: ['English', 'German', 'French', 'Polish', 'Arabic'],
          },
        ],
        hasCredential: [
          {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'Diving Center Accreditation',
            name: 'PADI Dive Center #7181',
            identifier: '7181',
            recognizedBy: {
              '@type': 'Organization',
              name: 'PADI (Professional Association of Diving Instructors)',
              url: 'https://www.padi.com/dive-center/egypt/the-lighthouse-diving-center/',
            },
          },
          {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'Marine & Diving Safety Accreditation',
            name: 'CDWS Member #101289',
            identifier: '101289',
            recognizedBy: {
              '@type': 'Organization',
              name: 'CDWS (Chamber of Diving and Watersports)',
              url: 'https://www.cdws.travel/members/safari-boats/hurghada/thelighthouse/7181',
            },
          },
        ],
        areaServed: areas.map(([type, name]) => ({ '@type': type, name })),
        knowsAbout: MASTER_KEYWORDS,
        sameAs: SOCIAL_PROFILES,
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: DOMAIN,
        name: BRAND_NAME,
        alternateName: [
          'The Light House Hurghada',
          'The Lighthouse Diving Hurghada',
          'The Lighthouse Diving Center Hurghada',
          'Hurghada Lighthouse',
          'Diving Lighthouse',
          'lighthouse diving',
        ],
        inLanguage: currentLang,
        publisher: { '@id': PROVIDER_ID },
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${DOMAIN}/${currentLang}/services/{search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };

  return (
    <html lang={currentLang} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <body className="bg-black text-white antialiased min-h-screen relative selection:bg-red-600 selection:text-white overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalStructuredData) }}
        />

        <Script
          id="google-tag-manager"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtag/js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-T9ZSGSH4');
            `,
          }}
        />

        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-T9ZSGSH4"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>

        <NextIntlClientProvider messages={messages} locale={currentLang}>
          <div className="fixed top-0 left-0 w-full h-full z-[-1] overflow-hidden pointer-events-none bg-black">
            <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-red-950/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-zinc-900/30 rounded-full blur-[120px]" />
          </div>

          <Header locale={currentLang} />

          <div className="relative z-10 w-full pt-20 min-h-screen">{children}</div>

          <Footer />

          <AIChatWidget />
        </NextIntlClientProvider>

        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

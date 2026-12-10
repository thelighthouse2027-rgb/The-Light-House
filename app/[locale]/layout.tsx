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

// ضع روابط صفحاتك الفعلية هنا (أي رابط تتركه فارغاً '' سيتم تجاهله تلقائياً بأمان)
const SOCIAL_PROFILES = [
  GOOGLE_MAPS_URL,
  '', // رابط صفحة فيسبوك Facebook URL
  '', // رابط حساب انستجرام Instagram URL
  '', // رابط حساب تيك توك TikTok URL
  '', // رابط صفحة تريب أدفايزر TripAdvisor URL
].filter(Boolean);

const SUPPORTED_LOCALES = ['en', 'de', 'fr', 'pl'] as const;
type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

function normalizeLocale(locale: string): SupportedLocale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(locale)
    ? (locale as SupportedLocale)
    : 'en';
}

const LOCALE_SEO_CONFIG: Record<
  SupportedLocale,
  {
    defaultTitle: string;
    titleTemplate: string;
    description: string;
    siteName: string;
    keywords: string[];
  }
> = {
  en: {
    defaultTitle: 'The Light House Hurghada | Diving, Snorkeling & Red Sea Safari Center',
    titleTemplate: '%s | The Light House Diving Center Hurghada',
    description:
      'The Light House (The Lighthouse Diving Hurghada) — Independent PADI (#7181) & CDWS (#101289) diving center at Long Beach Resort, Sahl Hasheesh Road, Hurghada. Book daily boat diving, PADI courses, Dolphin House snorkeling, wreck dives, and Red Sea sea safaris.',
    siteName: 'The Light House Diving Center Hurghada',
    keywords: [
      'The Light House',
      'The Light House Hurghada',
      'The Light House Diving Center',
      'The Lighthouse Diving Center',
      'The Lighthouse Diving Hurghada',
      'Hurghada Lighthouse',
      'Diving Lighthouse',
      'Diving Center Hurghada Lighthouse',
      'Diving Hurghada',
      'Scuba Diving Hurghada',
      'Best Diving Center in Hurghada',
      'PADI Diving Center Hurghada 7181',
      'CDWS Diving Center Hurghada 101289',
      'PADI Open Water Course Hurghada',
      'Introductory Diving Hurghada',
      'Daily Boat Diving Hurghada',
      'Long Beach Resort Hurghada Diving',
      'Sahl Hasheesh Diving Center',
      'Dolphin House Snorkeling Hurghada',
      'Red Sea Sea Safari Hurghada',
      'Wreck Diving Hurghada Thistlegorm',
      'Red Sea Diving Egypt',
    ],
  },
  de: {
    defaultTitle: 'The Light House Hurghada | Tauchbasis, Schnorcheln & Rotes Meer Safaris',
    titleTemplate: '%s | The Light House Tauchcenter Hurghada',
    description:
      'The Light House (Lighthouse Tauchbasis Hurghada) — Unabhängiges PADI (#7181) & CDWS (#101289) Tauchcenter im Long Beach Resort, Sahl Hasheesh Road, Hurghada. Jetzt Tauchen in Hurghada, PADI Tauchkurse, Dolphin House Schnorcheln, Wracktauchen & Bootssafaris buchen.',
    siteName: 'The Light House Tauchcenter Hurghada',
    keywords: [
      'The Light House',
      'The Light House Hurghada',
      'Lighthouse Tauchbasis Hurghada',
      'The Lighthouse Diving Center',
      'The Lighthouse Diving Hurghada',
      'Hurghada Lighthouse',
      'Diving Lighthouse',
      'Tauchen Hurghada',
      'Tauchbasis Hurghada',
      'Tauchschule Hurghada',
      'Beste Tauchbasis Hurghada',
      'PADI Tauchkurse Hurghada 7181',
      'CDWS Tauchbasis Hurghada 101289',
      'Open Water Diver Hurghada',
      'Schnuppertauchen Hurghada',
      'Tagestouren Tauchen Hurghada',
      'Long Beach Resort Hurghada Tauchen',
      'Sahl Hasheesh Tauchen',
      'Dolphin House Hurghada Schnorcheln',
      'Bootstour Rotes Meer Hurghada',
      'Wracktauchen Rotes Meer Thistlegorm',
      'Rotes Meer Tauchen Ägypten',
    ],
  },
  fr: {
    defaultTitle: 'The Light House Hurghada | Centre de Plongée, Snorkeling & Croisières Mer Rouge',
    titleTemplate: '%s | The Light House Centre de Plongée Hurghada',
    description:
      'The Light House (Lighthouse Centre de Plongée Hurghada) — Centre indépendant PADI (#7181) & CDWS (#101289) au Long Beach Resort, route de Sahl Hasheesh, Hurghada. Réservez votre plongée sous-marine, cours PADI, snorkeling Dolphin House, plongée sur épaves et sorties bateau.',
    siteName: 'The Light House Centre de Plongée Hurghada',
    keywords: [
      'The Light House',
      'The Light House Hurghada',
      'Lighthouse Centre de Plongée Hurghada',
      'The Lighthouse Diving Center',
      'The Lighthouse Diving Hurghada',
      'Hurghada Lighthouse',
      'Diving Lighthouse',
      'Plongée Hurghada',
      'Centre de plongée Hurghada',
      'Plongée sous-marine Hurghada',
      'Meilleur centre de plongée Hurghada',
      'Cours PADI Hurghada 7181',
      'Centre CDWS Hurghada 101289',
      'Open Water Diver Hurghada',
      'Baptême de plongée Hurghada',
      'Sortie bateau plongée Hurghada',
      'Long Beach Resort Hurghada Plongée',
      'Sahl Hasheesh Plongée',
      'Dolphin House Hurghada Snorkeling',
      'Excursion bateau Mer Rouge Hurghada',
      'Plongée épaves Mer Rouge Thistlegorm',
      'Plongée Mer Rouge Égypte',
    ],
  },
  pl: {
    defaultTitle: 'The Light House Hurghada | Centrum Nurkowe, Snorkeling i Rejsy Morze Czerwone',
    titleTemplate: '%s | The Light House Centrum Nurkowe Hurghada',
    description:
      'The Light House (Lighthouse Centrum Nurkowe Hurghada) — Niezależne centrum nurkowe PADI (#7181) i CDWS (#101289) w Long Beach Resort, Sahl Hasheesh Road, Hurghada. Zarezerwuj nurkowanie w Hurghadzie, kursy PADI, snorkeling Dolphin House, nurkowanie wrakowe i rejsy łodzią.',
    siteName: 'The Light House Centrum Nurkowe Hurghada',
    keywords: [
      'The Light House',
      'The Light House Hurghada',
      'Lighthouse Centrum Nurkowe Hurghada',
      'The Lighthouse Diving Center',
      'The Lighthouse Diving Hurghada',
      'Hurghada Lighthouse',
      'Diving Lighthouse',
      'Nurkowanie Hurghada',
      'Centrum nurkowe Hurghada',
      'Szkoła nurkowania Hurghada',
      'Najlepsze centrum nurkowe Hurghada',
      'Kursy PADI Hurghada 7181',
      'Centrum CDWS Hurghada 101289',
      'Kurs Open Water Diver Hurghada',
      'Nurkowanie próbne Hurghada',
      'Nurkowanie z łodzi Hurghada',
      'Long Beach Resort Hurghada Nurkowanie',
      'Sahl Hasheesh Nurkowanie',
      'Dolphin House Hurghada Snorkeling',
      'Rejsy statkiem Morze Czerwone Hurghada',
      'Nurkowanie wrakowe Thistlegorm',
      'Nurkowanie Morze Czerwone Egipt',
    ],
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
    title: {
      default: seo.defaultTitle,
      template: seo.titleTemplate,
    },
    description: seo.description,
    keywords: seo.keywords,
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
    verification: {
      google: 'uTh7j9DgOVKNqb3Iv--B4MSk3gY9u_G5XlSTZ-ArhhU',
    },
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

  const globalStructuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SportsActivityLocation',
        '@id': PROVIDER_ID,
        name: BRAND_NAME,
        alternateName: [
          'The Light House Diving Center',
          'The Light House Hurghada',
          'The Lighthouse Diving Center',
          'The Lighthouse Diving Hurghada',
          'The Lighthouse Diving Center Hurghada',
          'Hurghada Lighthouse',
          'Diving Lighthouse',
          'Diving Center Hurghada Lighthouse',
          'The Light House Tauchbasis Hurghada',
          'The Light House Centre de Plongée Hurghada',
          'The Light House Centrum Nurkowe Hurghada',
        ],
        description: seo.description,
        url: DOMAIN,
        telephone: '+201289562737',
        email: 'therighthouse2027@gmail.com',
        image: DEFAULT_OG_IMAGE,
        priceRange: '€€',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Long Beach Resort, Sahl Hasheesh Road',
          addressLocality: 'Hurghada',
          addressRegion: 'Red Sea Governorate',
          addressCountry: 'EG',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 27.0789,
          longitude: 33.8456,
        },
        hasCredential: [
          {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'Diving Center Accreditation',
            name: 'PADI Dive Center #7181',
            identifier: '7181',
            recognizedBy: {
              '@type': 'Organization',
              name: 'PADI (Professional Association of Diving Instructors)',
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
            },
          },
        ],
        areaServed: [
          { '@type': 'Place', name: 'Hurghada' },
          { '@type': 'Place', name: 'Long Beach Resort' },
          { '@type': 'Place', name: 'Sahl Hasheesh' },
          { '@type': 'Place', name: 'Giftun Island' },
          { '@type': 'Place', name: 'Abu Ramada' },
          { '@type': 'Place', name: 'Red Sea' },
          { '@type': 'Country', name: 'Egypt' },
        ],
        knowsAbout: [
          'Diving Hurghada',
          'Scuba Diving in Hurghada',
          'Tauchen Hurghada',
          'Plongée Hurghada',
          'Nurkowanie Hurghada',
          'PADI Open Water Diver Course',
          'PADI Advanced Open Water Diver Course',
          'PADI Rescue Diver & Divemaster',
          'CDWS Diving Safety Standards',
          'Introductory Scuba Diving Hurghada',
          'Daily Boat Diving Hurghada',
          'Dolphin House Snorkeling Hurghada',
          'Red Sea Sea Safari & Water Sports',
          'House Reef Shore Dives Long Beach Resort',
          'SS Thistlegorm Wreck Diving',
          'Salem Express & Abu Nuhas Wreck Diving',
          'Sahl Hasheesh Diving & Snorkeling',
        ],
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

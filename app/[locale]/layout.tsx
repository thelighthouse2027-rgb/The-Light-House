import '@/app/globals.css';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import AIChatWidget from '@/app/components/AIChatWidget';
import Script from 'next/script';
import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

const DOMAIN = 'https://www.thelighthousee.com';

const OFFICIAL_SAME_AS = [
  'https://maps.app.goo.gl/gzKJCPirGvcorPrT7',
  'https://g.page/r/Ce5BwiKcBEpPEBM/review',
  'https://www.padi.com/dive-center/egypt/the-lighthouse-diving-center/',
  'https://www.cdws.travel/members/safari-boats/hurghada/thelighthouse/7181',
  'https://www.tripadvisor.com/Attraction_Review-g27118717-d34863356-Reviews-The_Light_House_Diving_Center-Hurghada_1_Hurghada_Red_Sea_and_Sinai.html',
  'https://www.facebook.com/profile.php?id=61594850792813',
  'https://www.instagram.com/thelighthouse_hurghada/',
  'https://www.tiktok.com/@thelighthouse_hurghada',
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    metadataBase: new URL(DOMAIN),
    title: {
      default: 'The Light House Hurghada | Diving & Safari Center Red Sea',
      template: '%s | The Light House Diving Center Hurghada',
    },
    description:
      'Official PADI & CDWS (#7181) certified diving center at Long Beach Resort, Sahl Hasheesh Road, Hurghada. Book scuba diving courses, daily boat dives, snorkeling, and Red Sea safaris.',
    keywords: [
      'The Light House Diving Center',
      'The Light House Hurghada',
      'The Lighthouse Diving Center Hurghada',
      'Diving Center Hurghada',
      'PADI Diving Hurghada',
      'Long Beach Resort Hurghada Diving',
      'Sahl Hasheesh Diving Center',
      'Red Sea Diving & Safari Hurghada',
    ],
    verification: {
      google: 'uTh7j9DgOVKNqb3Iv--B4MSk3gY9u_G5XlSTZ-ArhhU',
    },
    alternates: {
      canonical: `${DOMAIN}/${locale}`,
      languages: {
        en: `${DOMAIN}/en`,
        de: `${DOMAIN}/de`,
        fr: `${DOMAIN}/fr`,
        pl: `${DOMAIN}/pl`,
        'x-default': `${DOMAIN}/en`,
      },
    },
    openGraph: {
      title: 'The Light House Hurghada | Diving & Safari Center Red Sea',
      description:
        'Explore and book your PADI diving courses, daily boat dives, snorkeling, and safari adventures with The Light House Diving Center at Long Beach Resort, Hurghada.',
      url: `${DOMAIN}/${locale}`,
      siteName: 'The Light House Diving Center Hurghada',
      images: [
        {
          url: `${DOMAIN}/images/hero-bg.jpg`,
          width: 1200,
          height: 630,
          alt: 'The Light House Diving Center Hurghada - Long Beach Resort',
        },
      ],
      locale: locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'The Light House Hurghada | Diving & Safari Center',
      description:
        'PADI & CDWS (#7181) certified diving center at Long Beach Resort, Sahl Hasheesh Road, Hurghada.',
      images: [`${DOMAIN}/images/hero-bg.jpg`],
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
  const messages = await getMessages();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': ['SportsActivityLocation', 'LocalBusiness'],
    '@id': `${DOMAIN}/#organization`,
    name: 'The Light House Diving Center',
    alternateName: [
      'The Light House Hurghada',
      'The Lighthouse Diving Center Hurghada',
      'The Light House Diving & Safari Center',
      'مركز ذا لايت هاوس للغوص الغردقة',
    ],
    description:
      'Official PADI & CDWS (#7181) certified diving and safari center in Hurghada at Long Beach Resort, Sahl Hasheesh Road, offering PADI courses, daily boat diving, snorkeling, and Red Sea wreck excursions.',
    logo: `${DOMAIN}/logo.png`,
    image: `${DOMAIN}/images/hero-bg.jpg`,
    url: DOMAIN,
    telephone: '+201289562737',
    priceRange: '€€',
    paymentAccepted: 'Cash, Credit Card, Debit Card, NFC Mobile Payment',
    currenciesAccepted: 'EUR, EGP, USD',
    hasMap: 'https://maps.app.goo.gl/gzKJCPirGvcorPrT7',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Long Beach Resort, Sahl Hasheesh Road',
      addressLocality: 'Hurghada',
      addressRegion: 'Red Sea Governorate',
      postalCode: '84511',
      addressCountry: 'EG',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 27.0831464,
      longitude: 33.8600943,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '08:00',
        closes: '17:00',
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '182',
      bestRating: '5',
    },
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
        url: 'https://api.whatsapp.com/send/?phone=201036930803&text&type=phone_number&app_absent=0',
        availableLanguage: ['English', 'German', 'French', 'Polish', 'Arabic'],
      },
    ],
    memberOf: [
      {
        '@type': 'Organization',
        name: 'PADI (Professional Association of Diving Instructors)',
        url: 'https://www.padi.com/dive-center/egypt/the-lighthouse-diving-center/',
      },
      {
        '@type': 'Organization',
        name: 'CDWS (Chamber of Diving and Watersports) - Member #7181',
        url: 'https://www.cdws.travel/members/safari-boats/hurghada/thelighthouse/7181',
      },
    ],
    areaServed: [
      { '@type': 'Place', name: 'Hurghada, Red Sea, Egypt' },
      { '@type': 'Place', name: 'Sahl Hasheesh, Hurghada, Egypt' },
      { '@type': 'Place', name: 'Makadi Bay, Hurghada, Egypt' },
    ],
    sameAs: OFFICIAL_SAME_AS,
  };

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-black text-white antialiased min-h-screen relative selection:bg-red-600 selection:text-white overflow-x-hidden">
        {/* تحميل GTM بخاصية lazyOnload بعد رسم الشاشة وتفادي إبطاء المعالج */}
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

        <NextIntlClientProvider messages={messages} locale={locale}>
          <div className="fixed top-0 left-0 w-full h-full z-[-1] overflow-hidden pointer-events-none bg-black">
            <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-red-950/20 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-zinc-900/30 rounded-full blur-[120px]"></div>
          </div>

          <Header locale={locale} />

          <div className="relative z-10 w-full pt-20 min-h-screen">
            {children}
          </div>

          <Footer />

          <AIChatWidget />
        </NextIntlClientProvider>

        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

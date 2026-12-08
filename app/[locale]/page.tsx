import Hero from '../components/Hero';
import DivingCoursesSection from '../components/DivingCoursesSection';
import Services from '../components/Services';
import Features from '../components/Features';
import SafariSection from '../components/SafariSection';
import InfoSection from '../components/InfoSection';
import LocationSection from '../components/LocationSection';
import VideoGallery from '../components/VideoGallery';
import PromoBanner from '../components/PromoBanner';
import PromoPopup from '../components/PromoPopup';
import GoogleReviews from '../components/GoogleReviews';
import { client } from '@/sanity/lib/client';
import type { Metadata } from 'next';

const SITE_URL = 'https://www.thelighthousee.com';
const SUPPORTED_LOCALES = ['en', 'de', 'fr', 'pl'] as const;
type LocaleCode = (typeof SUPPORTED_LOCALES)[number];

const OFFICIAL_PROFILES = [
  'https://maps.app.goo.gl/gzKJCPirGvcorPrT7',
  'https://g.page/r/Ce5BwiKcBEpPEBM/review',
  'https://www.padi.com/dive-center/egypt/the-lighthouse-diving-center/',
  'https://www.cdws.travel/members/safari-boats/hurghada/thelighthouse/7181',
  'https://www.tripadvisor.com/Attraction_Review-g27118717-d34863356-Reviews-The_Light_House_Diving_Center-Hurghada_1_Hurghada_Red_Sea_and_Sinai.html',
  'https://www.facebook.com/profile.php?id=61594850792813',
  'https://www.instagram.com/thelighthouse_hurghada/',
  'https://www.tiktok.com/@thelighthouse_hurghada',
];

export const revalidate = 60;

function normalizeLocale(locale: string): LocaleCode {
  return SUPPORTED_LOCALES.includes(locale as LocaleCode)
    ? (locale as LocaleCode)
    : 'en';
}

async function getPromoBanner() {
  const query = `*[_type == "promoBanner"][0]{
    ...,
    "imageUrl": image.asset->url
  }`;
  try {
    return await client.fetch(query);
  } catch (error) {
    console.error('Error fetching Promo Banner:', error);
    return null;
  }
}

async function getHomeSeo(locale: string) {
  const currentLang = normalizeLocale(locale);
  const query = `*[_type == "homeSeo"][0]{
    "metaTitle": metaTitle[$currentLang],
    "metaDescription": metaDescription[$currentLang]
  }`;
  try {
    return await client.fetch(query, { currentLang });
  } catch (error) {
    console.error('Error fetching Home SEO:', error);
    return null;
  }
}

function buildHomeJsonLd(currentLang: LocaleCode, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SportsActivityLocation',
    '@id': `${SITE_URL}/#diving-center`,
    name: 'The Light House Diving Center',
    alternateName: 'The Light House Diving & Safari Center',
    url: `${SITE_URL}/${currentLang}`,
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}/diving.webp`,
    description,
    telephone: '+201289562737',
    priceRange: '$$',
    paymentAccepted: 'Cash, Credit Card, Debit Card, NFC Mobile Payment',
    currenciesAccepted: 'EUR, USD, EGP',
    hasMap: 'https://maps.app.goo.gl/gzKJCPirGvcorPrT7',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Long Beach Resort, Sahl Hashish Road',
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
    sameAs: OFFICIAL_PROFILES,
    areaServed: [
      { '@type': 'Place', name: 'Hurghada, Red Sea, Egypt' },
      { '@type': 'Place', name: 'Sahl Hasheesh, Hurghada, Egypt' },
      { '@type': 'Place', name: 'Makadi Bay, Hurghada, Egypt' },
    ],
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const currentLang = normalizeLocale(locale);
  const seoData = await getHomeSeo(currentLang);

  const defaultTitles: Record<LocaleCode, string> = {
    en: 'The Light House Diving Center | PADI Diving & Boat Trips in Hurghada',
    de: 'The Light House Diving Center | PADI Tauchen & Bootsausflüge in Hurghada',
    fr: 'The Light House Diving Center | Plongée PADI & Sorties en Mer à Hurghada',
    pl: 'The Light House Diving Center | Nurkowanie PADI i Rejsy w Hurghadzie',
  };

  const defaultDescriptions: Record<LocaleCode, string> = {
    en: 'Official PADI & CDWS (#7181) certified diving center at Long Beach Resort, Sahl Hasheesh Road, Hurghada. Book PADI diving courses, daily boat dives, wreck diving, and Red Sea sea trips.',
    de: 'Offizielles PADI- & CDWS-zertifiziertes (#7181) Tauchzentrum im Long Beach Resort, Sahl Hasheesh Road, Hurghada. PADI-Tauchkurse, tägliche Bootstauchgänge und Ausflüge im Roten Meer.',
    fr: 'Centre de plongée certifié PADI & CDWS (#7181) au Long Beach Resort, route de Sahl Hasheesh, Hurghada. Cours PADI, plongées quotidiennes en bateau et sorties en mer Rouge.',
    pl: 'Oficjalne centrum nurkowe z certyfikatem PADI i CDWS (#7181) w Long Beach Resort, Sahl Hasheesh Road, Hurghada. Kursy PADI, codzienne nurkowania z łodzi i rejsy po Morzu Czerwonym.',
  };

  const metaTitle = seoData?.metaTitle || defaultTitles[currentLang];
  const metaDescription = seoData?.metaDescription || defaultDescriptions[currentLang];

  return {
    title: metaTitle,
    description: metaDescription,
    alternates: {
      canonical: `${SITE_URL}/${currentLang}`,
      languages: {
        'x-default': `${SITE_URL}/en`,
        en: `${SITE_URL}/en`,
        de: `${SITE_URL}/de`,
        fr: `${SITE_URL}/fr`,
        pl: `${SITE_URL}/pl`,
      },
    },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: `${SITE_URL}/${currentLang}`,
      siteName: 'The Light House Diving Center',
      images: [
        {
          url: `${SITE_URL}/diving.webp`,
          width: 1200,
          height: 630,
          alt: 'The Light House Diving Center Hurghada',
        },
      ],
      locale: currentLang,
      type: 'website',
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const currentLang = normalizeLocale(locale);
  const bannerData = await getPromoBanner();
  const seoData = await getHomeSeo(currentLang);

  const schemaDescription =
    seoData?.metaDescription ||
    'Official PADI & CDWS (#7181) certified diving center at Long Beach Resort, Sahl Hasheesh Road, Hurghada. Book PADI diving courses, daily boat dives, wreck diving, and Red Sea sea trips.';

  return (
    <main className="w-full bg-black min-h-screen text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildHomeJsonLd(currentLang, schemaDescription)),
        }}
      />

      <PromoPopup data={bannerData} locale={locale} />

      <div className="w-full">
        <PromoBanner data={bannerData} locale={locale} />
      </div>

      <div className="pb-10 px-2 md:px-6">
        <Hero />
      </div>

      <div className="w-full pb-10 px-2 md:px-6">
        <DivingCoursesSection />
      </div>

      <div className="w-full pb-10">
        <Services locale={locale} />
      </div>

      <div className="w-full pb-10">
        <Features />
      </div>

      <div className="w-full pb-20 px-2 md:px-6">
        <SafariSection locale={locale} />
      </div>

      <div className="w-full py-10">
        <VideoGallery locale={locale} />
      </div>

      <div className="w-full pb-20 px-2 md:px-6">
        <InfoSection locale={locale} />
      </div>

      <div className="w-full pb-20 px-2 md:px-6">
        <GoogleReviews />
      </div>

      <div className="w-full pb-20 px-2 md:px-6 relative z-10">
        <LocationSection />
      </div>
    </main>
  );
}

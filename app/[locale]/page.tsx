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
const BRAND_NAME = 'The Light House';
const PROVIDER_ID = `${SITE_URL}/#provider`;
const WEBSITE_ID = `${SITE_URL}/#website`;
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

const HOME_SEO_DATA: Record<
  LocaleCode,
  {
    title: string;
    description: string;
    slogan: string;
    keywords: string[];
    faqs: Array<{ question: string; answer: string }>;
    catalogItems: Array<{ name: string; description: string; urlPath: string }>;
  }
> = {
  en: {
    title: 'The Light House Hurghada | The Lighthouse Diving Center & Red Sea Trips',
    description:
      'The Light House (The Lighthouse Diving Hurghada) — Official PADI (#7181) & CDWS (#101289) certified diving center at Long Beach Resort, Sahl Hasheesh Road, Hurghada. Book PADI diving courses, daily boat dives, Dolphin House snorkeling, wreck diving, and Red Sea sea safaris.',
    slogan: 'Your Certified PADI & CDWS Diving & Red Sea Safari Center at Long Beach Resort, Hurghada',
    keywords: [
      'The Light House',
      'The Light House Hurghada',
      'The Light House Diving Center',
      'The Lighthouse Diving Center',
      'The Lighthouse Diving Hurghada',
      'The Lighthouse Diving Center Hurghada',
      'Hurghada Lighthouse',
      'Diving Lighthouse',
      'Diving Center Hurghada Lighthouse',
      'Diving Hurghada',
      'Scuba Diving Hurghada',
      'Best Diving Center in Hurghada',
      'PADI Diving Center Hurghada',
      'Long Beach Resort Hurghada Diving',
      'Sahl Hasheesh Diving Center',
      'Dolphin House Snorkeling Hurghada',
      'Wreck Diving Hurghada Thistlegorm',
      'Red Sea Sea Safari Hurghada',
    ],
    faqs: [
      {
        question: 'Where is The Light House Diving Center located in Hurghada?',
        answer:
          'The Light House (The Lighthouse Diving Hurghada) is an independent diving center located directly on the beachfront inside Long Beach Resort on Sahl Hasheesh Road, Hurghada, Red Sea, Egypt, with direct access to a private house reef and daily boat departures.',
      },
      {
        question: 'Is The Light House Hurghada officially certified by PADI and CDWS?',
        answer:
          'Yes, The Light House is an officially accredited PADI Dive Center (#7181) and a registered member of the Chamber of Diving and Watersports (CDWS #101289), operating with certified multilingual instructors in English, German, French, Polish, and Arabic.',
      },
      {
        question: 'What diving and snorkeling trips can I book with The Light House in Hurghada?',
        answer:
          'Guests can book PADI certification courses (Open Water, Advanced, Rescue, Divemaster), introductory discovery dives, daily 2-dive boat trips, house reef shore dives, Dolphin House snorkeling excursions, Red Sea sea safaris, and wreck dives to SS Thistlegorm, Salem Express, and Abu Nuhas.',
      },
      {
        question: 'Does The Light House provide hotel transfers in Hurghada and Sahl Hasheesh?',
        answer:
          'Yes, round-trip transfers from hotels in Hurghada, Sahl Hasheesh, and Makadi Bay are available for daily diving packages, PADI courses, and snorkeling boat excursions.',
      },
    ],
    catalogItems: [
      {
        name: 'Daily Boat Diving Packages in Hurghada',
        description: 'Guided 2-dive daily boat excursions to Red Sea coral reefs around Hurghada and Sahl Hasheesh.',
        urlPath: '/en/services/daily-diving',
      },
      {
        name: 'PADI Scuba Diving Courses Hurghada',
        description: 'Official PADI Open Water Diver, Advanced Open Water, Rescue Diver, and Specialty certifications.',
        urlPath: '/en/services/padi-courses',
      },
      {
        name: 'Dolphin House & Red Sea Snorkeling Trips',
        description: 'Full-day yacht snorkeling trips to Dolphin House and Giftun coral reefs with lunch and drinks.',
        urlPath: '/en/services/snorkeling-trips',
      },
      {
        name: 'Red Sea Wreck Diving Expeditions',
        description: 'Guided wreck dives to SS Thistlegorm, Salem Express, Giannis D, and Carnatic at Abu Nuhas.',
        urlPath: '/en/services/wreck-diving',
      },
    ],
  },
  de: {
    title: 'The Light House Hurghada | Lighthouse Tauchbasis & Rotes Meer Ausflüge',
    description:
      'The Light House (Lighthouse Tauchbasis Hurghada) — Offizielles PADI- & CDWS-zertifiziertes (#7181 / #101289) Tauchcenter im Long Beach Resort, Sahl Hasheesh Road, Hurghada. PADI-Tauchkurse, tägliche Bootstauchgänge, Dolphin House Schnorcheln und Safaris im Roten Meer.',
    slogan: 'Ihre zertifizierte PADI & CDWS Tauchbasis im Long Beach Resort, Hurghada',
    keywords: [
      'The Light House',
      'The Light House Hurghada',
      'The Lighthouse Diving Hurghada',
      'Lighthouse Tauchbasis Hurghada',
      'The Lighthouse Diving Center',
      'Hurghada Lighthouse',
      'Diving Lighthouse',
      'Tauchen Hurghada',
      'Tauchbasis Hurghada',
      'Tauchschule Hurghada',
      'Beste Tauchbasis Hurghada',
      'PADI Tauchkurse Hurghada',
      'Long Beach Resort Hurghada Tauchen',
      'Sahl Hasheesh Tauchen',
      'Dolphin House Hurghada Schnorcheln',
      'Wracktauchen Rotes Meer Thistlegorm',
    ],
    faqs: [
      {
        question: 'Wo befindet sich The Light House Diving Center in Hurghada?',
        answer:
          'The Light House (Lighthouse Tauchbasis Hurghada) ist eine eigenständige Tauchbasis direkt am Strand im Long Beach Resort an der Sahl Hasheesh Road in Hurghada am Roten Meer mit direktem Zugang zum Hausriff.',
      },
      {
        question: 'Ist The Light House Hurghada von PADI und CDWS zertifiziert?',
        answer:
          'Ja, The Light House ist ein offiziell zertifiziertes PADI Dive Center (#7181) und Mitglied der CDWS (#101289) mit mehrsprachigen Tauchlehrern auf Deutsch, Englisch, Französisch, Polnisch und Arabisch.',
      },
      {
        question: 'Welche Tauch- und Schnorchelausflüge bietet The Light House an?',
        answer:
          'Wir bieten PADI-Tauchkurse (Open Water, Advanced, Rescue, Divemaster), Schnuppertauchen für Anfänger, tägliche Bootstauchgänge, Hausriff-Tauchgänge, Dolphin House Schnorchelausflüge sowie Wracktauchen zur SS Thistlegorm und Abu Nuhas.',
      },
    ],
    catalogItems: [
      {
        name: 'Tägliche Bootstauchgänge in Hurghada',
        description: 'Geführte 2-Tauchgänge-Tagestouren zu den schönsten Korallenriffen vor Hurghada und Sahl Hasheesh.',
        urlPath: '/de/services/daily-diving',
      },
      {
        name: 'PADI Tauchkurse Hurghada',
        description: 'Offizielle PADI Open Water Diver, Advanced Open Water und Spezialkurse mit zertifizierten Tauchlehrern.',
        urlPath: '/de/services/padi-courses',
      },
      {
        name: 'Dolphin House Schnorchelausflug Hurghada',
        description: 'Ganztägige Bootstour zum Dolphin House mit Schnorchelstopps, Mittagessen und Getränken an Bord.',
        urlPath: '/de/services/snorkeling-trips',
      },
    ],
  },
  fr: {
    title: 'The Light House Hurghada | Lighthouse Centre de Plongée & Mer Rouge',
    description:
      'The Light House (Lighthouse Centre de Plongée Hurghada) — Centre indépendant certifié PADI & CDWS (#7181 / #101289) au Long Beach Resort, route de Sahl Hasheesh, Hurghada. Cours PADI, plongées quotidiennes en bateau, snorkeling Dolphin House et sorties en mer Rouge.',
    slogan: 'Votre centre de plongée certifié PADI & CDWS au Long Beach Resort, Hurghada',
    keywords: [
      'The Light House',
      'The Light House Hurghada',
      'The Lighthouse Diving Hurghada',
      'Lighthouse Centre de Plongée Hurghada',
      'The Lighthouse Diving Center',
      'Hurghada Lighthouse',
      'Diving Lighthouse',
      'Plongée Hurghada',
      'Centre de plongée Hurghada',
      'Meilleur centre de plongée Hurghada',
      'Cours PADI Hurghada',
      'Long Beach Resort Hurghada Plongée',
      'Sahl Hasheesh Plongée',
      'Dolphin House Hurghada Snorkeling',
      'Plongée épaves Mer Rouge Thistlegorm',
    ],
    faqs: [
      {
        question: 'Où se situe The Light House Diving Center à Hurghada ?',
        answer:
          'The Light House (Lighthouse Centre de Plongée Hurghada) est un centre indépendant situé directement sur la plage du Long Beach Resort, route de Sahl Hasheesh à Hurghada en mer Rouge, avec accès direct au récif maison.',
      },
      {
        question: 'Le centre The Light House Hurghada est-il certifié PADI et CDWS ?',
        answer:
          'Oui, The Light House est un centre officiellement accrédité PADI (#7181) et membre de la CDWS (#101289), avec des moniteurs francophones, anglophones, germanophones et polonophones.',
      },
      {
        question: 'Quelles activités de plongée et snorkeling propose The Light House ?',
        answer:
          'Nous proposons des formations PADI (Open Water, Advanced, Rescue, Divemaster), des baptêmes de plongée, des sorties bateau quotidiennes, des excursions snorkeling à Dolphin House et des plongées sur épaves (SS Thistlegorm, Abu Nuhas).',
      },
    ],
    catalogItems: [
      {
        name: 'Plongées quotidiennes en bateau à Hurghada',
        description: 'Sorties guidées de 2 plongées par jour sur les récifs coralliens d’Hurghada et Sahl Hasheesh.',
        urlPath: '/fr/services/daily-diving',
      },
      {
        name: 'Cours de plongée PADI Hurghada',
        description: 'Formations officielles PADI Open Water Diver, Advanced Open Water et spécialités.',
        urlPath: '/fr/services/padi-courses',
      },
      {
        name: 'Excursion Snorkeling Dolphin House Hurghada',
        description: 'Journée en bateau à Dolphin House avec arrêts snorkeling, déjeuner et boissons inclus.',
        urlPath: '/fr/services/snorkeling-trips',
      },
    ],
  },
  pl: {
    title: 'The Light House Hurghada | Lighthouse Centrum Nurkowe i Rejsy',
    description:
      'The Light House (Lighthouse Centrum Nurkowe Hurghada) — Niezależne centrum nurkowe z certyfikatem PADI i CDWS (#7181 / #101289) w Long Beach Resort, Sahl Hasheesh Road, Hurghada. Kursy PADI, codzienne nurkowania z łodzi, snorkeling Dolphin House i rejsy po Morzu Czerwonym.',
    slogan: 'Certyfikowane centrum nurkowe PADI i CDWS w Long Beach Resort, Hurghada',
    keywords: [
      'The Light House',
      'The Light House Hurghada',
      'The Lighthouse Diving Hurghada',
      'Lighthouse Centrum Nurkowe Hurghada',
      'The Lighthouse Diving Center',
      'Hurghada Lighthouse',
      'Diving Lighthouse',
      'Nurkowanie Hurghada',
      'Centrum nurkowe Hurghada',
      'Najlepsze centrum nurkowe Hurghada',
      'Kursy PADI Hurghada',
      'Long Beach Resort Hurghada Nurkowanie',
      'Sahl Hasheesh Nurkowanie',
      'Dolphin House Hurghada Snorkeling',
      'Nurkowanie wrakowe Thistlegorm',
    ],
    faqs: [
      {
        question: 'Gdzie znajduje się centrum nurkowe The Light House w Hurghadzie?',
        answer:
          'The Light House (Lighthouse Centrum Nurkowe Hurghada) to niezależne centrum nurkowe położone bezpośrednio przy plaży na terenie Long Beach Resort przy Sahl Hasheesh Road w Hurghadzie nad Morzem Czerwonym.',
      },
      {
        question: 'Czy The Light House Hurghada posiada certyfikaty PADI i CDWS?',
        answer:
          'Tak, The Light House jest oficjalnym centrum nurkowym PADI (#7181) oraz członkiem CDWS (#101289), zatrudniającym instruktorów mówiących po polsku, angielsku, niemiecku, francusku i arabsku.',
      },
      {
        question: 'Jakie wycieczki nurkowe i snorkelingowe oferuje The Light House?',
        answer:
          'Oferujemy kursy PADI (Open Water, Advanced, Rescue, Divemaster), nurkowanie próbne dla początkujących, codzienne wyprawy nurkowe z łodzi, snorkeling w Dolphin House oraz nurkowania wrakowe na SS Thistlegorm i Abu Nuhas.',
      },
    ],
    catalogItems: [
      {
        name: 'Codzienne nurkowanie z łodzi w Hurghadzie',
        description: 'Wyprawy z przewodnikiem (2 nurkowania dziennie) na rafy koralowe Hurghady i Sahl Hasheesh.',
        urlPath: '/pl/services/daily-diving',
      },
      {
        name: 'Kursy nurkowania PADI Hurghada',
        description: 'Oficjalne szkolenia PADI Open Water Diver, Advanced Open Water oraz specjalizacje.',
        urlPath: '/pl/services/padi-courses',
      },
      {
        name: 'Rejs Snorkeling Dolphin House Hurghada',
        description: 'Całodniowy rejs łodzią na Dolphin House ze snorkelingiem, obiadem i napojami w cenie.',
        urlPath: '/pl/services/snorkeling-trips',
      },
    ],
  },
};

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

function buildHomeJsonLd(currentLang: LocaleCode, pageTitle: string, description: string) {
  const canonicalUrl = `${SITE_URL}/${currentLang}`;
  const localeConfig = HOME_SEO_DATA[currentLang];

  return {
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
          'The Light House Diving & Safari Center',
          'The Light House Tauchbasis Hurghada',
          'The Light House Centre de Plongée Hurghada',
          'The Light House Centrum Nurkowe Hurghada',
        ],
        slogan: localeConfig.slogan,
        url: canonicalUrl,
        logo: `${SITE_URL}/logo.png`,
        image: [`${SITE_URL}/diving.webp`, `${SITE_URL}/images/hero-bg.jpg`],
        description,
        telephone: '+201289562737',
        email: 'therighthouse2027@gmail.com',
        priceRange: '€€',
        paymentAccepted: 'Cash, Credit Card, Debit Card, NFC Mobile Payment',
        currenciesAccepted: 'EUR, USD, EGP',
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
        amenityFeature: [
          { '@type': 'LocationFeatureSpecification', name: 'Direct Beachfront House Reef Access', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Daily Diving & Snorkeling Boats', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Multilingual PADI Instructors', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Hotel Pickup & Transfer Service', value: true },
          { '@type': 'LocationFeatureSpecification', name: 'Full Scuba Rental Equipment', value: true },
        ],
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
            name: 'CDWS Accredited Center (#101289 / #7181)',
            identifier: '101289',
            recognizedBy: {
              '@type': 'Organization',
              name: 'CDWS (Chamber of Diving and Watersports)',
              url: 'https://www.cdws.travel/members/safari-boats/hurghada/thelighthouse/7181',
            },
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
            name: 'CDWS (Chamber of Diving and Watersports)',
            url: 'https://www.cdws.travel/members/safari-boats/hurghada/thelighthouse/7181',
          },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${BRAND_NAME} Hurghada Diving & Snorkeling Services`,
          itemListElement: localeConfig.catalogItems.map((item) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: item.name,
              description: item.description,
              url: `${SITE_URL}${item.urlPath}`,
            },
          })),
        },
        knowsAbout: [
          'Diving Hurghada',
          'Scuba Diving in Hurghada',
          'Tauchen Hurghada',
          'Plongée Hurghada',
          'Nurkowanie Hurghada',
          'PADI Open Water Diver Course',
          'PADI Advanced Open Water Diver Course',
          'PADI Rescue Diver & Divemaster',
          'Daily Boat Diving Hurghada',
          'Dolphin House Snorkeling Hurghada',
          'Red Sea Sea Safari & Water Sports',
          'House Reef Shore Dives Long Beach Resort',
          'SS Thistlegorm Wreck Diving',
          'Salem Express & Abu Nuhas Wreck Diving',
          'Sahl Hasheesh Diving & Snorkeling',
        ],
        sameAs: OFFICIAL_PROFILES,
        areaServed: [
          { '@type': 'Place', name: 'Hurghada, Red Sea, Egypt' },
          { '@type': 'Place', name: 'Long Beach Resort, Hurghada, Egypt' },
          { '@type': 'Place', name: 'Sahl Hasheesh, Hurghada, Egypt' },
          { '@type': 'Place', name: 'Makadi Bay, Hurghada, Egypt' },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        inLanguage: currentLang,
        mainEntity: localeConfig.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: pageTitle,
        description,
        inLanguage: currentLang,
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': PROVIDER_ID },
        mainEntity: { '@id': `${canonicalUrl}#faq` },
      },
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
  const defaults = HOME_SEO_DATA[currentLang];

  const metaTitle = seoData?.metaTitle || defaults.title;
  const metaDescription = seoData?.metaDescription || defaults.description;

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: defaults.keywords,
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
      siteName: 'The Light House Diving Center Hurghada',
      images: [
        {
          url: `${SITE_URL}/diving.webp`,
          width: 1200,
          height: 630,
          alt: 'The Light House Diving Center Hurghada - Long Beach Resort',
        },
      ],
      locale: currentLang,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDescription,
      images: [`${SITE_URL}/diving.webp`],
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
  const defaults = HOME_SEO_DATA[currentLang];

  const schemaTitle = seoData?.metaTitle || defaults.title;
  const schemaDescription = seoData?.metaDescription || defaults.description;

  return (
    <main className="w-full bg-black min-h-screen text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildHomeJsonLd(currentLang, schemaTitle, schemaDescription)),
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

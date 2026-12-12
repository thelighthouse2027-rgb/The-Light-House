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

export const revalidate = 60;

const SITE_URL = 'https://www.thelighthousee.com';
const DEFAULT_SERVICE_IMAGE = `${SITE_URL}/diving.webp`;
const BRAND_NAME = 'The Light House';
const PROVIDER_ID = `${SITE_URL}/#provider`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const MAPS_URL = 'https://maps.app.goo.gl/gzKJCPirGvcorPrT7';
const LIGHTHOUSE_PHONE = '+201289562737';
const DESK_PHONE = '+201036930803';
const SUPPORTED_LOCALES = ['en', 'de', 'fr', 'pl'] as const;
type LocaleCode = (typeof SUPPORTED_LOCALES)[number];

const PROFILES = [
  MAPS_URL,
  'https://g.page/r/Ce5BwiKcBEpPEBM/review',
  'https://www.padi.com/dive-center/egypt/the-lighthouse-diving-center/',
  'https://www.cdws.travel/members/safari-boats/hurghada/thelighthouse/7181',
  'https://www.tripadvisor.com/Attraction_Review-g27118717-d34863356-Reviews-The_Light_House_Diving_Center-Hurghada_1_Hurghada_Red_Sea_and_Sinai.html',
  'https://www.facebook.com/profile.php?id=61594850792813',
  'https://www.instagram.com/thelighthouse_hurghada/',
  'https://www.tiktok.com/@thelighthouse_hurghada',
];

const ALT_NAMES = [
  'The Lighthouse',
  'The Lighthouse Hurghada',
  'The Lighthouse Diving Center',
  'The Light House Hurghada',
  'The Light House Diving Center',
  'Hurghada lighthouse',
  'lighthouse diving',
  'The Lighthouse Center',
];

const KW = [
  'lighthouse',
  'the lighthouse',
  'lighthouse Hurghada',
  'Hurghada lighthouse',
  'lighthouse diving',
  'lighthouse diving center',
  'diving in Hurghada',
  'scuba diving Hurghada',
  'best diving center in Hurghada',
  'PADI diving center Hurghada',
  'CDWS diving center Hurghada',
  'Red Sea diving Hurghada',
  'Long Beach Resort Hurghada diving',
  'Sahl Hasheesh diving',
  'Makadi Bay diving',
  'PADI Open Water Diver Hurghada',
  'PADI Advanced Open Water Hurghada',
  'PADI Divemaster Hurghada',
  'daily boat diving Hurghada',
  'house reef shore diving Hurghada',
  'Dolphin House Hurghada snorkeling',
  'snorkeling trips Hurghada',
  'wreck diving Hurghada',
  'SS Thistlegorm wreck diving',
  'Abu Nuhas wreck diving',
  'Red Sea sea safari Hurghada',
  'Tauchen in Hurghada',
  'Tauchbasis Hurghada',
  'PADI Tauchkurse Hurghada',
  'plongée à Hurghada',
  'centre de plongée Hurghada',
  'cours PADI Hurghada',
  'nurkowanie w Hurghadzie',
  'centrum nurkowe Hurghada',
  'kursy PADI Hurghada',
];

const HOME_META: Record<
  LocaleCode,
  {
    title: string;
    description: string;
    slogan: string;
    faqs: [string, string][];
    services: [string, string, string][];
  }
> = {
  en: {
    title: 'Diving in Hurghada | The Lighthouse, Hurghada Lighthouse & Dive Center Lighthouse',
    description:
      'Diving in Hurghada at The Lighthouse — Official PADI (#7181) & CDWS (#101289) certified diving center at Long Beach Resort, Sahl Hasheesh Road, Hurghada.',
    slogan: 'Diving in Hurghada & Red Sea Safaris at Long Beach Resort (PADI #7181 • CDWS #101289)',
    faqs: [
      [
        'Where is The Lighthouse located for diving in Hurghada?',
        'The Lighthouse is on the beachfront inside Long Beach Resort, Sahl Hasheesh Road, Hurghada, Red Sea, Egypt, with direct house reef access and daily boats.',
      ],
      [
        'Is The Lighthouse Hurghada certified by PADI and CDWS?',
        'Yes, accredited PADI Dive Center (#7181) and CDWS member (#101289) with multilingual instructors.',
      ],
      [
        'What diving in Hurghada trips and courses are available?',
        'Introductory dives, daily 2-dive boat trips, house reef shore dives, PADI courses, Dolphin House snorkeling, Red Sea sea safaris, and wreck dives.',
      ],
    ],
    services: [
      [
        'Diving in Hurghada — Daily Boat Diving Packages',
        'Guided 2-dive daily boat excursions to Red Sea coral reefs around Hurghada and Sahl Hasheesh.',
        '/en/services/daily-diving',
      ],
      [
        'PADI Scuba Diving Courses Hurghada',
        'Official PADI Open Water Diver, Advanced Open Water, Rescue Diver, and Specialty certifications.',
        '/en/services/padi-courses',
      ],
      [
        'Dolphin House & Red Sea Snorkeling Trips',
        'Full-day boat snorkeling trips to Dolphin House and Giftun reefs with lunch and drinks.',
        '/en/services/snorkeling-trips',
      ],
      [
        'Red Sea Wreck Diving Expeditions',
        'Guided wreck dives to SS Thistlegorm, Salem Express, Giannis D, and Carnatic at Abu Nuhas.',
        '/en/services/wreck-diving',
      ],
    ],
  },
  de: {
    title: 'Tauchen in Hurghada | The Lighthouse, Hurghada Lighthouse & Lighthouse Tauchbasis',
    description:
      'Tauchen in Hurghada bei The Lighthouse — Offizielle PADI (#7181) & CDWS (#101289) Tauchbasis im Long Beach Resort, Sahl Hasheesh Road, Hurghada.',
    slogan: 'Tauchen in Hurghada & Rotes Meer Safaris im Long Beach Resort (PADI #7181 • CDWS #101289)',
    faqs: [
      [
        'Wo befindet sich The Lighthouse in Hurghada?',
        'Direkt am Strand im Long Beach Resort an der Sahl Hasheesh Road in Hurghada am Roten Meer mit Hausriff-Zugang und täglichen Bootsausfahrten.',
      ],
      [
        'Ist die Tauchbasis PADI- und CDWS-zertifiziert?',
        'Ja, zertifiziertes PADI Dive Center (#7181) und CDWS-Mitglied (#101289) mit mehrsprachigen Tauchlehrern.',
      ],
      [
        'Welche Tauch- und Schnorchelausflüge werden angeboten?',
        'Schnuppertauchen, tägliche 2-Tauchgänge-Bootstouren, Hausriff-Tauchen, PADI-Kurse, Dolphin House Schnorcheln und Wracktauchen.',
      ],
    ],
    services: [
      [
        'Tauchen in Hurghada — Tägliche Bootstauchgänge',
        'Geführte 2-Tauchgänge-Tagestouren zu den Korallenriffen vor Hurghada und Sahl Hasheesh.',
        '/de/services/daily-diving',
      ],
      [
        'PADI Tauchkurse Hurghada',
        'Offizielle PADI Open Water Diver, Advanced Open Water und Spezialkurse.',
        '/de/services/padi-courses',
      ],
      [
        'Dolphin House Schnorchelausflug Hurghada',
        'Ganztägige Bootstour zum Dolphin House mit Schnorchelstopps, Mittagessen und Getränken.',
        '/de/services/snorkeling-trips',
      ],
    ],
  },
  fr: {
    title: 'Plongée à Hurghada | The Lighthouse, Hurghada Lighthouse & Centre de Plongée',
    description:
      'Plongée à Hurghada avec The Lighthouse — Centre certifié PADI (#7181) & CDWS (#101289) au Long Beach Resort, route de Sahl Hasheesh, Hurghada.',
    slogan: 'Plongée à Hurghada & Safaris Mer Rouge au Long Beach Resort (PADI #7181 • CDWS #101289)',
    faqs: [
      [
        'Où se situe The Lighthouse à Hurghada ?',
        'Sur la plage du Long Beach Resort, route de Sahl Hasheesh à Hurghada en mer Rouge, avec accès récif maison et sorties bateau quotidiennes.',
      ],
      [
        'Le centre est-il certifié PADI et CDWS ?',
        'Oui, accrédité PADI (#7181) et membre CDWS (#101289) avec moniteurs multilingues.',
      ],
      [
        'Quelles sorties plongée et snorkeling sont proposées ?',
        'Baptêmes, sorties bateau quotidiennes, récif maison, formations PADI, snorkeling à Dolphin House et plongées sur épaves.',
      ],
    ],
    services: [
      [
        'Plongée à Hurghada — Sorties Bateau Quotidiennes',
        'Sorties guidées de 2 plongées par jour sur les récifs coralliens d’Hurghada et Sahl Hasheesh.',
        '/fr/services/daily-diving',
      ],
      [
        'Cours de plongée PADI Hurghada',
        'Formations officielles PADI Open Water Diver, Advanced Open Water et spécialités.',
        '/fr/services/padi-courses',
      ],
      [
        'Excursion Snorkeling Dolphin House Hurghada',
        'Journée en bateau à Dolphin House avec snorkeling, déjeuner et boissons inclus.',
        '/fr/services/snorkeling-trips',
      ],
    ],
  },
  pl: {
    title: 'Nurkowanie w Hurghadzie | The Lighthouse, Hurghada Lighthouse & Centrum Nurkowe',
    description:
      'Nurkowanie w Hurghadzie z The Lighthouse — Certyfikowane centrum nurkowe PADI (#7181) i CDWS (#101289) w Long Beach Resort, Sahl Hasheesh Road, Hurghada.',
    slogan: 'Nurkowanie w Hurghadzie i rejsy po Morzu Czerwonym w Long Beach Resort (PADI #7181 • CDWS #101289)',
    faqs: [
      [
        'Gdzie znajduje się The Lighthouse w Hurghadzie?',
        'Bezpośrednio przy plaży w Long Beach Resort przy Sahl Hasheesh Road w Hurghadzie nad Morzem Czerwonym, z rafą domową i codziennymi rejsami.',
      ],
      [
        'Czy centrum posiada certyfikaty PADI i CDWS?',
        'Tak, akredytowane centrum PADI (#7181) i członek CDWS (#101289) z wielojęzycznymi instruktorami.',
      ],
      [
        'Jakie wycieczki nurkowe i snorkelingowe są dostępne?',
        'Nurkowania próbne, codzienne rejsy nurkowe z łodzi, rafa domowa, kursy PADI, snorkeling w Dolphin House oraz nurkowania na wrakach.',
      ],
    ],
    services: [
      [
        'Nurkowanie w Hurghadzie — Codzienne Nurkowania z Łodzi',
        'Wyprawy z przewodnikiem (2 nurkowania dziennie) na rafy koralowe Hurghady i Sahl Hasheesh.',
        '/pl/services/daily-diving',
      ],
      [
        'Kursy nurkowania PADI Hurghada',
        'Oficjalne szkolenia PADI Open Water Diver, Advanced Open Water oraz specjalizacje.',
        '/pl/services/padi-courses',
      ],
      [
        'Rejs Snorkeling Dolphin House Hurghada',
        'Całodniowy rejs łodzią na Dolphin House ze snorkelingiem, obiadem i napojami w cenie.',
        '/pl/services/snorkeling-trips',
      ],
    ],
  },
};

const normalizeLocale = (locale: string): LocaleCode =>
  SUPPORTED_LOCALES.includes(locale as LocaleCode) ? (locale as LocaleCode) : 'en';

async function fetchSanitySingle(typeName: string, fields: string, params?: Record<string, string>) {
  try {
    return await client.fetch(`*[_type == "${typeName}"][0]{ ${fields} }`, params);
  } catch (err) {
    console.error(`Sanity ${typeName} fetch error:`, err);
    return null;
  }
}

async function getHomeSeo(lang: LocaleCode) {
  return fetchSanitySingle(
    'homeSeo',
    '"metaTitle": metaTitle[$lang], "metaDescription": metaDescription[$lang], targetKeywords',
    { lang }
  );
}

function buildGraph(locale: LocaleCode, pageTitle: string, description: string, extraKeywords: string[] = []) {
  const canonicalUrl = `${SITE_URL}/${locale}`;
  const cfg = HOME_META[locale];
  const mergedKeywords = Array.from(new Set([...extraKeywords, ...KW]));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SportsActivityLocation',
        '@id': PROVIDER_ID,
        name: BRAND_NAME,
        alternateName: ALT_NAMES,
        slogan: cfg.slogan,
        url: canonicalUrl,
        logo: `${SITE_URL}/logo.png`,
        image: [DEFAULT_SERVICE_IMAGE, `${SITE_URL}/images/hero-bg.jpg`],
        description,
        telephone: LIGHTHOUSE_PHONE,
        email: 'therighthouse2027@gmail.com',
        priceRange: '€€',
        paymentAccepted: 'Cash, Credit Card, Debit Card, NFC Mobile Payment',
        currenciesAccepted: 'EUR, USD, EGP',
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
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
            opens: '08:00',
            closes: '17:00',
          },
        ],
        aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '182', bestRating: '5' },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: LIGHTHOUSE_PHONE,
            contactType: 'customer service',
            availableLanguage: ['English', 'German', 'French', 'Polish', 'Arabic'],
          },
          {
            '@type': 'ContactPoint',
            telephone: DESK_PHONE,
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
              name: 'PADI',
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
              name: 'CDWS',
              url: 'https://www.cdws.travel/members/safari-boats/hurghada/thelighthouse/7181',
            },
          },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${BRAND_NAME} Hurghada Diving & Snorkeling Services`,
          itemListElement: cfg.services.map(([name, desc, path]) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name, description: desc, url: `${SITE_URL}${path}` },
          })),
        },
        knowsAbout: mergedKeywords,
        sameAs: PROFILES,
        areaServed: [
          'Hurghada, Red Sea, Egypt',
          'Long Beach Resort, Hurghada, Egypt',
          'Sahl Hasheesh, Hurghada, Egypt',
          'Makadi Bay, Hurghada, Egypt',
        ].map((name) => ({ '@type': 'Place', name })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonicalUrl}#faq`,
        inLanguage: locale,
        mainEntity: cfg.faqs.map(([question, text]) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text },
        })),
      },
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: pageTitle,
        description,
        inLanguage: locale,
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': PROVIDER_ID },
        mainEntity: { '@id': `${canonicalUrl}#faq` },
      },
    ],
  };
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const lang = normalizeLocale(locale);
  const seo = await getHomeSeo(lang);
  const cfg = HOME_META[lang];
  const title = seo?.metaTitle || cfg.title;
  const description = seo?.metaDescription || cfg.description;
  const keywords =
    Array.isArray(seo?.targetKeywords) && seo.targetKeywords.length > 0
      ? Array.from(new Set([...seo.targetKeywords, ...KW]))
      : KW;
  const url = `${SITE_URL}/${lang}`;

  return {
    title,
    description,
    keywords,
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
      canonical: url,
      languages: {
        'x-default': `${SITE_URL}/en`,
        en: `${SITE_URL}/en`,
        de: `${SITE_URL}/de`,
        fr: `${SITE_URL}/fr`,
        pl: `${SITE_URL}/pl`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'The Light House Diving Center Hurghada',
      images: [
        {
          url: DEFAULT_SERVICE_IMAGE,
          width: 1200,
          height: 630,
          alt: 'The Light House Diving Center Hurghada - Long Beach Resort',
        },
      ],
      locale: lang,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [DEFAULT_SERVICE_IMAGE],
    },
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const lang = normalizeLocale(locale);
  const [bannerData, seo] = await Promise.all([
    fetchSanitySingle('promoBanner', '..., "imageUrl": image.asset->url'),
    getHomeSeo(lang),
  ]);
  const cfg = HOME_META[lang];
  const schemaTitle = seo?.metaTitle || cfg.title;
  const schemaDescription = seo?.metaDescription || cfg.description;
  const extraKeywords = Array.isArray(seo?.targetKeywords) ? seo.targetKeywords : [];

  return (
    <main className="w-full bg-black min-h-screen text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildGraph(lang, schemaTitle, schemaDescription, extraKeywords)),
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

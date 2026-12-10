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

const ALL_LIGHTHOUSE_ALTERNATE_NAMES = [
  'The Lighthouse',
  'The Lighthouse Hurghada',
  'The Lighthouse Diving',
  'The Lighthouse Diving Center',
  'The Lighthouse Diving Centre',
  'The Lighthouse Diving Hurghada',
  'The Lighthouse Diving Center Hurghada',
  'The Lighthouse Dive Center',
  'The Lighthouse Dive Center Hurghada',
  'The Light House Hurghada',
  'The Light House Diving',
  'The Light House Diving Center',
  'The Light House Diving Center Hurghada',
  'The Light House Dive Center Hurghada',
  'Lighthouse',
  'Lighthouse Hurghada',
  'Hurghada Lighthouse',
  'Lighthouse Diving',
  'Diving Lighthouse',
  'Lighthouse Diving Hurghada',
  'Lighthouse Diving Center',
  'Lighthouse Diving Center Hurghada',
  'Diving Center Lighthouse',
  'Diving Center Hurghada Lighthouse',
  'Hurghada Diving Center Lighthouse',
  'Lighthouse Dive Center',
  'Lighthouse Dive Center Hurghada',
  'Lighthouse Scuba Diving Hurghada',
  'Lighthouse Long Beach Resort Hurghada',
  'The Light House Tauchbasis Hurghada',
  'Lighthouse Tauchbasis Hurghada',
  'The Light House Centre de Plongée Hurghada',
  'Lighthouse Centre de Plongée Hurghada',
  'The Light House Centrum Nurkowe Hurghada',
  'Lighthouse Centrum Nurkowe Hurghada',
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
    title: 'Diving in Hurghada | The Lighthouse & The Light House Diving Center',
    description:
      'Diving in Hurghada at The Lighthouse (The Light House Diving Center / Lighthouse Hurghada) — Official PADI (#7181) & CDWS (#101289) certified diving center at Long Beach Resort, Sahl Hasheesh Road, Hurghada. Book diving in Hurghada, PADI courses, daily boat dives, house reef shore dives, Dolphin House snorkeling, wreck diving, and Red Sea sea safaris.',
    slogan: 'Diving in Hurghada & Red Sea Safaris at Long Beach Resort (PADI #7181 • CDWS #101289)',
    keywords: [
      'diving in Hurghada',
      'diving Hurghada',
      'scuba diving Hurghada',
      'scuba diving in Hurghada',
      'diving center',
      'diving center Hurghada',
      'diving centre Hurghada',
      'dive center Hurghada',
      'best diving center in Hurghada',
      'best dive center Hurghada',
      'PADI diving center Hurghada',
      'PADI dive center Hurghada',
      'lighthouse',
      'the lighthouse',
      'the light house',
      'lighthouse Hurghada',
      'the lighthouse Hurghada',
      'the light house Hurghada',
      'Hurghada lighthouse',
      'diving lighthouse',
      'lighthouse diving',
      'lighthouse diving Hurghada',
      'the lighthouse diving',
      'the lighthouse diving Hurghada',
      'lighthouse diving center',
      'the lighthouse diving center',
      'the light house diving center',
      'the lighthouse diving center Hurghada',
      'the light house diving center Hurghada',
      'diving center Hurghada lighthouse',
      'Hurghada diving center lighthouse',
      'lighthouse dive center Hurghada',
      'Long Beach Resort Hurghada diving',
      'Long Beach Resort diving center',
      'Sahl Hasheesh diving',
      'Sahl Hasheesh diving center',
      'diving in Sahl Hasheesh',
      'Red Sea diving Hurghada',
      'PADI courses Hurghada',
      'PADI Open Water Hurghada',
      'daily boat diving Hurghada',
      'introductory dive Hurghada',
      'beginner diving Hurghada',
      'house reef diving Hurghada',
      'Dolphin House Hurghada',
      'Dolphin House snorkeling Hurghada',
      'snorkeling trips Hurghada',
      'wreck diving Hurghada',
      'SS Thistlegorm wreck diving',
      'Abu Nuhas wreck diving',
      'Red Sea sea safari Hurghada',
    ],
    faqs: [
      {
        question: 'Where is The Lighthouse (The Light House Diving Center) located in Hurghada?',
        answer:
          'The Lighthouse (The Light House Diving Center / Lighthouse Hurghada) is an independent diving center located directly on the beachfront inside Long Beach Resort on Sahl Hasheesh Road, Hurghada, Red Sea, Egypt, with direct access to a private house reef and daily diving boats.',
      },
      {
        question: 'Is The Lighthouse Hurghada officially certified by PADI and CDWS?',
        answer:
          'Yes, The Light House is an officially accredited PADI Dive Center (#7181) and a registered member of the Chamber of Diving and Watersports (CDWS #101289), operating with certified multilingual instructors in English, German, French, Polish, and Arabic.',
      },
      {
        question: 'What diving in Hurghada packages and courses does The Lighthouse offer?',
        answer:
          'We offer introductory discovery dives for beginners, daily 2-dive boat trips, house reef shore dives, official PADI courses (Open Water Diver, Advanced Open Water, Rescue Diver, Divemaster, Specialties), Dolphin House snorkeling excursions, Red Sea sea safaris, and wreck dives to SS Thistlegorm, Salem Express, and Abu Nuhas.',
      },
      {
        question: 'Does The Lighthouse Diving Center provide hotel transfers in Hurghada and Sahl Hasheesh?',
        answer:
          'Yes, round-trip transfers from hotels across Hurghada, Sahl Hasheesh, and Makadi Bay are available for daily diving packages, PADI certification courses, and snorkeling boat trips.',
      },
    ],
    catalogItems: [
      {
        name: 'Diving in Hurghada — Daily Boat Diving Packages',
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
    title: 'Tauchen in Hurghada | The Lighthouse & Lighthouse Tauchbasis Hurghada',
    description:
      'Tauchen in Hurghada bei The Lighthouse (The Light House Diving Center / Lighthouse Hurghada) — Offizielle PADI (#7181) & CDWS (#101289) Tauchbasis im Long Beach Resort, Sahl Hasheesh Road, Hurghada. PADI-Tauchkurse, tägliche Bootstauchgänge, Hausriff-Tauchen, Dolphin House Schnorcheln und Safaris im Roten Meer.',
    slogan: 'Tauchen in Hurghada & Rotes Meer Safaris im Long Beach Resort (PADI #7181 • CDWS #101289)',
    keywords: [
      'Tauchen in Hurghada',
      'Tauchen Hurghada',
      'Tauchbasis Hurghada',
      'Tauchcenter Hurghada',
      'Tauchschule Hurghada',
      'Beste Tauchbasis Hurghada',
      'PADI Tauchbasis Hurghada',
      'PADI Tauchkurse Hurghada',
      'diving in Hurghada',
      'diving center Hurghada',
      'lighthouse',
      'the lighthouse',
      'the light house',
      'lighthouse Hurghada',
      'the lighthouse Hurghada',
      'the light house Hurghada',
      'Hurghada lighthouse',
      'diving lighthouse',
      'lighthouse diving Hurghada',
      'the lighthouse diving center',
      'the light house diving center',
      'Lighthouse Tauchbasis Hurghada',
      'The Lighthouse Tauchbasis',
      'Long Beach Resort Hurghada Tauchen',
      'Long Beach Resort Tauchbasis',
      'Sahl Hasheesh Tauchen',
      'Sahl Hasheesh Tauchbasis',
      'Schnuppertauchen Hurghada',
      'tägliche Bootstauchgänge Hurghada',
      'Hausriff Tauchen Hurghada',
      'Dolphin House Hurghada Schnorcheln',
      'Schnorchelausflug Hurghada',
      'Wracktauchen Hurghada Thistlegorm',
      'Abu Nuhas Wracktauchen',
    ],
    faqs: [
      {
        question: 'Wo befindet sich The Lighthouse (Lighthouse Tauchbasis) in Hurghada?',
        answer:
          'The Lighthouse (The Light House Diving Center / Lighthouse Hurghada) ist eine eigenständige Tauchbasis direkt am Strand im Long Beach Resort an der Sahl Hasheesh Road in Hurghada am Roten Meer mit direktem Zugang zum Hausriff und täglichen Bootsausfahrten.',
      },
      {
        question: 'Ist die Tauchbasis The Lighthouse Hurghada PADI- und CDWS-zertifiziert?',
        answer:
          'Ja, The Light House ist ein offiziell zertifiziertes PADI Dive Center (#7181) und Mitglied der CDWS (#101289) mit mehrsprachigen Tauchlehrern auf Deutsch, Englisch, Französisch, Polnisch und Arabisch.',
      },
      {
        question: 'Welche Tauch- und Schnorchelausflüge bietet The Lighthouse in Hurghada an?',
        answer:
          'Wir bieten Schnuppertauchen für Anfänger, tägliche 2-Tauchgänge-Bootstouren, Hausriff-Tauchgänge, PADI-Kurse (Open Water, Advanced, Rescue, Divemaster), Dolphin House Schnorchelausflüge sowie Wracktauchen zur SS Thistlegorm und Abu Nuhas.',
      },
    ],
    catalogItems: [
      {
        name: 'Tauchen in Hurghada — Tägliche Bootstauchgänge',
        description: 'Geführte 2-Tauchgänge-Tagestouren zu den schönsten Korallenriffen vor Hurghada und Sahl Hasheesh.',
        urlPath: '/de/services/daily-diving',
      },
      {
        name: 'PADI Tauchkurse Hurghada',
        description: 'Offizielle PADI Open Water Diver, Advanced Open Water und Spezialkurse.',
        urlPath: '/de/services/padi-courses',
      },
      {
        name: 'Dolphin House Schnorchelausflug Hurghada',
        description: 'Ganztägige Bootstour zum Dolphin House mit Schnorchelstopps, Mittagessen und Getränken.',
        urlPath: '/de/services/snorkeling-trips',
      },
    ],
  },
  fr: {
    title: 'Plongée à Hurghada | The Lighthouse & Lighthouse Centre de Plongée',
    description:
      'Plongée à Hurghada avec The Lighthouse (The Light House Diving Center / Lighthouse Hurghada) — Centre certifié PADI (#7181) & CDWS (#101289) au Long Beach Resort, route de Sahl Hasheesh, Hurghada. Formations PADI, plongées quotidiennes en bateau, récif maison, snorkeling Dolphin House et sorties en mer Rouge.',
    slogan: 'Plongée à Hurghada & Safaris Mer Rouge au Long Beach Resort (PADI #7181 • CDWS #101289)',
    keywords: [
      'plongée à Hurghada',
      'plongée Hurghada',
      'plongée sous-marine Hurghada',
      'centre de plongée Hurghada',
      'club de plongée Hurghada',
      'école de plongée Hurghada',
      'meilleur centre de plongée Hurghada',
      'centre PADI Hurghada',
      'cours PADI Hurghada',
      'diving in Hurghada',
      'diving center Hurghada',
      'lighthouse',
      'the lighthouse',
      'the light house',
      'lighthouse Hurghada',
      'the lighthouse Hurghada',
      'the light house Hurghada',
      'Hurghada lighthouse',
      'diving lighthouse',
      'lighthouse diving Hurghada',
      'the lighthouse diving center',
      'the light house diving center',
      'Lighthouse Centre de Plongée Hurghada',
      'Long Beach Resort Hurghada Plongée',
      'Long Beach Resort centre de plongée',
      'Sahl Hasheesh Plongée',
      'baptême de plongée Hurghada',
      'plongées quotidiennes bateau Hurghada',
      'plongée récif maison Hurghada',
      'Dolphin House Hurghada Snorkeling',
      'excursion snorkeling Hurghada',
      'plongée épaves Mer Rouge Thistlegorm',
    ],
    faqs: [
      {
        question: 'Où se situe The Lighthouse (Lighthouse Centre de Plongée) à Hurghada ?',
        answer:
          'The Lighthouse (The Light House Diving Center / Lighthouse Hurghada) est un centre indépendant situé directement sur la plage du Long Beach Resort, route de Sahl Hasheesh à Hurghada en mer Rouge, avec accès direct au récif maison.',
      },
      {
        question: 'Le centre The Lighthouse Hurghada est-il certifié PADI et CDWS ?',
        answer:
          'Oui, The Light House est officiellement accrédité PADI (#7181) et membre de la CDWS (#101289), avec des moniteurs francophones, anglophones, germanophones et polonophones.',
      },
      {
        question: 'Quelles sorties plongée et snorkeling propose The Lighthouse à Hurghada ?',
        answer:
          'Baptêmes de plongée, sorties bateau quotidiennes (2 plongées), plongée sur récif maison, cours PADI (Open Water, Advanced, Rescue, Divemaster), excursions snorkeling à Dolphin House et plongées sur épaves (SS Thistlegorm, Abu Nuhas).',
      },
    ],
    catalogItems: [
      {
        name: 'Plongée à Hurghada — Sorties Bateau Quotidiennes',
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
        description: 'Journée en bateau à Dolphin House avec snorkeling, déjeuner et boissons inclus.',
        urlPath: '/fr/services/snorkeling-trips',
      },
    ],
  },
  pl: {
    title: 'Nurkowanie w Hurghadzie | The Lighthouse & Lighthouse Centrum Nurkowe',
    description:
      'Nurkowanie w Hurghadzie z The Lighthouse (The Light House Diving Center / Lighthouse Hurghada) — Certyfikowane centrum nurkowe PADI (#7181) i CDWS (#101289) w Long Beach Resort, Sahl Hasheesh Road, Hurghada. Kursy PADI, codzienne nurkowania z łodzi, rafa domowa, snorkeling Dolphin House i rejsy po Morzu Czerwonym.',
    slogan: 'Nurkowanie w Hurghadzie i rejsy po Morzu Czerwonym w Long Beach Resort (PADI #7181 • CDWS #101289)',
    keywords: [
      'nurkowanie w Hurghadzie',
      'nurkowanie Hurghada',
      'centrum nurkowe Hurghada',
      'baza nurkowa Hurghada',
      'szkoła nurkowania Hurghada',
      'najlepsze centrum nurkowe Hurghada',
      'centrum nurkowe PADI Hurghada',
      'kursy PADI Hurghada',
      'diving in Hurghada',
      'diving center Hurghada',
      'lighthouse',
      'the lighthouse',
      'the light house',
      'lighthouse Hurghada',
      'the lighthouse Hurghada',
      'the light house Hurghada',
      'Hurghada lighthouse',
      'diving lighthouse',
      'lighthouse diving Hurghada',
      'the lighthouse diving center',
      'the light house diving center',
      'Lighthouse Centrum Nurkowe Hurghada',
      'Long Beach Resort Hurghada Nurkowanie',
      'Long Beach Resort baza nurkowa',
      'Sahl Hasheesh Nurkowanie',
      'nurkowanie próbne Hurghada',
      'codzienne nurkowanie z łodzi Hurghada',
      'rafa domowa Hurghada',
      'Dolphin House Hurghada Snorkeling',
      'wycieczki snorkeling Hurghada',
      'nurkowanie wrakowe Thistlegorm',
    ],
    faqs: [
      {
        question: 'Gdzie znajduje się The Lighthouse (Lighthouse Centrum Nurkowe) w Hurghadzie?',
        answer:
          'The Lighthouse (The Light House Diving Center / Lighthouse Hurghada) to niezależne centrum nurkowe położone bezpośrednio przy plaży na terenie Long Beach Resort przy Sahl Hasheesh Road w Hurghadzie nad Morzem Czerwonym.',
      },
      {
        question: 'Czy centrum nurkowe The Lighthouse Hurghada posiada certyfikaty PADI i CDWS?',
        answer:
          'Tak, The Light House jest oficjalnym centrum nurkowym PADI (#7181) oraz członkiem CDWS (#101289), zatrudniającym instruktorów mówiących po polsku, angielsku, niemiecku, francusku i arabsku.',
      },
      {
        question: 'Jakie wycieczki nurkowe i snorkelingowe oferuje The Lighthouse w Hurghadzie?',
        answer:
          'Oferujemy nurkowania próbne dla początkujących, codzienne rejsy nurkowe z łodzi (2 nurkowania), nurkowania z brzegu na rafie domowej, kursy PADI (Open Water, Advanced, Rescue, Divemaster), snorkeling w Dolphin House oraz nurkowania wrakowe na SS Thistlegorm i Abu Nuhas.',
      },
    ],
    catalogItems: [
      {
        name: 'Nurkowanie w Hurghadzie — Codzienne Nurkowania z Łodzi',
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

async function getHomeSeo(locale: LocaleCode) {
  const query = `*[_type == "homeSeo"][0]{
    "metaTitle": metaTitle[$locale],
    "metaDescription": metaDescription[$locale]
  }`;
  try {
    return await client.fetch(query, { locale });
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
        alternateName: ALL_LIGHTHOUSE_ALTERNATE_NAMES,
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
          'Diving in Hurghada',
          'Diving Hurghada',
          'Scuba Diving in Hurghada',
          'Diving Center Hurghada',
          'The Lighthouse Hurghada',
          'The Light House Diving Center',
          'Hurghada Lighthouse',
          'Diving Lighthouse',
          'Tauchen in Hurghada',
          'Tauchen Hurghada',
          'Tauchbasis Hurghada',
          'Plongée à Hurghada',
          'Plongée Hurghada',
          'Centre de plongée Hurghada',
          'Nurkowanie w Hurghadzie',
          'Nurkowanie Hurghada',
          'Centrum nurkowe Hurghada',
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

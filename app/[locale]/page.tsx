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
const MAPS_URL = 'https://maps.app.goo.gl/gzKJCPirGvcorPrT7';
const SUPPORTED_LOCALES = ['en', 'de', 'fr', 'pl'] as const;
type LocaleCode = (typeof SUPPORTED_LOCALES)[number];

const CONTACT_INFO = {
  primaryPhone: '+201289562737',
  secondaryPhone: '+201036930803',
  secondaryWaUrl: 'https://wa.me/201036930803',
  email: 'therighthouse2027@gmail.com',
  languages: ['English', 'German', 'French', 'Polish', 'Arabic'],
} as const;

const LOCATION_INFO = {
  streetAddress: 'Long Beach Resort, Sahl Hasheesh Road',
  addressLocality: 'Hurghada',
  addressRegion: 'Red Sea Governorate',
  postalCode: '84511',
  addressCountry: 'EG',
  latitude: 27.0831464,
  longitude: 33.8600943,
  areas: [
    'Hurghada, Red Sea, Egypt',
    'Long Beach Resort, Hurghada, Egypt',
    'Sahl Hasheesh, Hurghada, Egypt',
    'Makadi Bay, Hurghada, Egypt',
  ],
} as const;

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

const KW = [
  'lighthouse', 'the lighthouse', 'the light house', 'lighthouse Hurghada', 'Hurghada lighthouse',
  'the lighthouse Hurghada', 'the light house Hurghada', 'light Hurghada', 'light diver Hurghada',
  'lighthouse diving', 'diving lighthouse', 'lighthouse diving Hurghada', 'the lighthouse diving',
  'the lighthouse diving Hurghada', 'the light house diving', 'the light house diving Hurghada',
  'lighthouse diving center', 'lighthouse diving centre', 'the lighthouse diving center',
  'the light house diving center', 'the lighthouse diving center Hurghada',
  'the light house diving center Hurghada', 'lighthouse diving center Hurghada',
  'the lighthouse center', 'the light house center', 'center lighthouse', 'centre lighthouse',
  'dive center lighthouse', 'diving center lighthouse', 'diving center Hurghada lighthouse',
  'Hurghada diving center lighthouse', 'lighthouse dive center Hurghada',
  'lighthouse scuba diving Hurghada', 'Dahab lighthouse center',
  'diving in Hurghada', 'diving Hurghada', 'scuba diving Hurghada', 'scuba diving in Hurghada',
  'diving center', 'diving centre', 'diving center Hurghada', 'diving centre Hurghada',
  'dive center Hurghada', 'dive centre Hurghada', 'best diving center in Hurghada',
  'best dive center Hurghada', 'top diving center Hurghada', 'certified diving center Hurghada',
  'PADI diving center Hurghada', 'PADI dive center Hurghada', 'CDWS diving center Hurghada',
  'Red Sea diving Hurghada', 'Red Sea scuba diving Hurghada', 'Egypt Red Sea diving Hurghada',
  'Long Beach Resort Hurghada diving', 'Long Beach Resort diving center',
  'diving at Long Beach Resort Hurghada', 'Long Beach Resort house reef diving',
  'Sahl Hasheesh diving', 'diving in Sahl Hasheesh', 'Sahl Hasheesh diving center',
  'Sahl Hasheesh scuba diving', 'Sahl Hasheesh snorkeling trips',
  'Makadi Bay diving', 'diving near Makadi Bay Hurghada', 'Hurghada beachfront diving center',
  'PADI courses Hurghada', 'scuba diving courses Hurghada', 'learn to dive Hurghada',
  'PADI Open Water Diver Hurghada', 'PADI Open Water course Hurghada',
  'PADI Advanced Open Water Hurghada', 'PADI Rescue Diver Hurghada',
  'PADI Divemaster Hurghada', 'PADI Discover Scuba Diving Hurghada',
  'introductory dive Hurghada', 'try dive Hurghada', 'beginner scuba diving Hurghada',
  'refresh dive Hurghada', 'night dive Hurghada', 'deep dive specialty Hurghada',
  'daily boat diving Hurghada', 'daily diving packages Hurghada', '2 dives boat trip Hurghada',
  'house reef shore diving Hurghada', 'private diving boat Hurghada',
  'Dolphin House Hurghada', 'Dolphin House snorkeling Hurghada', 'swim with dolphins Hurghada',
  'snorkeling trips Hurghada', 'snorkeling in Hurghada', 'Giftun Island snorkeling Hurghada',
  'Orange Bay snorkeling Hurghada', 'Paradise Island snorkeling Hurghada',
  'Red Sea sea safari Hurghada', 'sea safari and water sports Hurghada',
  'wreck diving Hurghada', 'Red Sea wreck diving', 'SS Thistlegorm wreck diving Hurghada',
  'Salem Express wreck dive', 'Abu Nuhas wreck diving', 'Giannis D wreck dive',
  'Carnatic wreck dive', 'Abu Ramada diving Hurghada', 'Small Giftun diving', 'Umm Gamar diving',
  'Tauchen in Hurghada', 'Tauchen Hurghada', 'Tauchbasis Hurghada', 'Tauchcenter Hurghada',
  'Tauchschule Hurghada', 'Beste Tauchbasis Hurghada', 'PADI Tauchbasis Hurghada',
  'PADI Tauchkurse Hurghada', 'PADI Open Water Hurghada', 'Tauchpaket Hurghada',
  'tägliche Bootstauchgänge Hurghada', 'Hausriff Tauchen Hurghada',
  'Schnuppertauchen Hurghada', 'Tauchen für Anfänger Hurghada',
  'lighthouse Tauchen Hurghada', 'Hurghada lighthouse Tauchen', 'light Hurghada Tauchen',
  'The Lighthouse Tauchbasis Hurghada', 'Long Beach Resort Hurghada Tauchen',
  'Sahl Hasheesh Tauchen', 'Sahl Hasheesh Tauchbasis', 'Rotes Meer Tauchen Hurghada',
  'Dolphin House Hurghada Schnorcheln', 'Schnorchelausflug Hurghada',
  'Wracktauchen Hurghada', 'SS Thistlegorm Wracktauchen', 'Abu Nuhas Wracktauchen',
  'plongée à Hurghada', 'plongée Hurghada', 'centre de plongée Hurghada',
  'centre de plongée Hurghada', 'club de plongée Hurghada', 'école de plongée Hurghada',
  'meilleur centre de plongée Hurghada', 'centre PADI Hurghada', 'cours PADI Hurghada',
  'formation plongée Hurghada', 'Open Water Hurghada', 'forfait plongée Hurghada',
  'plongées quotidiennes bateau Hurghada', 'plongée récif maison Hurghada',
  'baptême de plongée Hurghada', 'plongée débutant Hurghada',
  'lighthouse plongée Hurghada', 'Hurghada lighthouse plongée', 'light Hurghada plongée',
  'The Lighthouse Centre de Plongée Hurghada', 'Long Beach Resort Hurghada Plongée',
  'Sahl Hasheesh Plongée', 'plongée mer Rouge Hurghada',
  'Dolphin House Hurghada Snorkeling', 'excursion snorkeling Hurghada',
  'plongée épaves Mer Rouge', 'plongée épave Thistlegorm Hurghada',
  'nurkowanie w Hurghadzie', 'nurkowanie Hurghada', 'centrum nurkowe Hurghada',
  'baza nurkowa Hurghada', 'szkoła nurkowania Hurghada', 'najlepsze centrum nurkowe Hurghada',
  'centrum nurkowe PADI Hurghada', 'kursy PADI Hurghada', 'kurs nurkowania Hurghada',
  'Open Water Hurghada', 'pakiety nurkowe Hurghada', 'codzienne nurkowanie z łodzi Hurghada',
  'rafa domowa Hurghada', 'nurkowanie próbne Hurghada', 'nurkowanie dla początkujących Hurghada',
  'lighthouse nurkowanie Hurghada', 'Hurghada lighthouse nurkowanie', 'light Hurghada nurkowanie',
  'The Lighthouse Centrum Nurkowe Hurghada', 'Long Beach Resort Hurghada Nurkowanie',
  'Sahl Hasheesh Nurkowanie', 'nurkowanie Morze Czerwone Hurghada',
  'Dolphin House Hurghada Snorkeling', 'wycieczki snorkeling Hurghada',
  'nurkowanie wrakowe Hurghada', 'wrak Thistlegorm nurkowanie',
];

export const revalidate = 60;

const normalizeLocale = (locale: string): LocaleCode =>
  SUPPORTED_LOCALES.includes(locale as LocaleCode) ? (locale as LocaleCode) : 'en';

const HOME_META: Record<
  LocaleCode,
  { title: string; description: string; slogan: string; faqs: [string, string][]; services: [string, string, string][] }
> = {
  en: {
    title: 'Diving in Hurghada | The Lighthouse, Hurghada Lighthouse & Dive Center Lighthouse',
    description:
      'Diving in Hurghada at The Lighthouse (Hurghada lighthouse / lighthouse diving / light Hurghada / The Lighthouse Center) — Official PADI (#7181) & CDWS (#101289) certified diving center at Long Beach Resort, Sahl Hasheesh Road, Hurghada. Book diving in Hurghada, PADI courses, daily boat dives, house reef shore dives, Dolphin House snorkeling, wreck diving, and Red Sea sea safaris.',
    slogan: 'Diving in Hurghada & Red Sea Safaris at Long Beach Resort (PADI #7181 • CDWS #101289)',
    faqs: [
      ['Where is The Lighthouse (Hurghada lighthouse / lighthouse diving) located for diving in Hurghada?', 'The Lighthouse (The Light House Diving Center / Hurghada lighthouse / The Lighthouse Center) is on the beachfront inside Long Beach Resort, Sahl Hasheesh Road, Hurghada, Red Sea, Egypt, with direct house reef access and daily boats.'],
      ['Is The Lighthouse Hurghada certified by PADI and CDWS?', 'Yes, accredited PADI Dive Center (#7181) and CDWS member (#101289) with multilingual instructors in English, German, French, Polish, and Arabic.'],
      ['What diving in Hurghada trips and courses are available?', 'Introductory dives, daily 2-dive boat trips, house reef shore dives, PADI courses (Open Water, Advanced, Rescue, Divemaster), Dolphin House snorkeling, Red Sea sea safaris, and wreck dives (SS Thistlegorm, Salem Express, Abu Nuhas).'],
    ],
    services: [
      ['Diving in Hurghada — Daily Boat Diving Packages', 'Guided 2-dive daily boat excursions to Red Sea coral reefs around Hurghada and Sahl Hasheesh.', '/en/services/daily-diving'],
      ['PADI Scuba Diving Courses Hurghada', 'Official PADI Open Water Diver, Advanced Open Water, Rescue Diver, and Specialty certifications.', '/en/services/padi-courses'],
      ['Dolphin House & Red Sea Snorkeling Trips', 'Full-day boat snorkeling trips to Dolphin House and Giftun reefs with lunch and drinks.', '/en/services/snorkeling-trips'],
      ['Red Sea Wreck Diving Expeditions', 'Guided wreck dives to SS Thistlegorm, Salem Express, Giannis D, and Carnatic at Abu Nuhas.', '/en/services/wreck-diving'],
    ],
  },
  de: {
    title: 'Tauchen in Hurghada | The Lighthouse, Hurghada Lighthouse & Lighthouse Tauchbasis',
    description:
      'Tauchen in Hurghada bei The Lighthouse (Hurghada lighthouse / lighthouse diving / light Hurghada / The Lighthouse Center) — Offizielle PADI (#7181) & CDWS (#101289) Tauchbasis im Long Beach Resort, Sahl Hasheesh Road, Hurghada. PADI-Tauchkurse, tägliche Bootstauchgänge, Hausriff-Tauchen, Dolphin House Schnorcheln und Safaris im Roten Meer.',
    slogan: 'Tauchen in Hurghada & Rotes Meer Safaris im Long Beach Resort (PADI #7181 • CDWS #101289)',
    faqs: [
      ['Wo befindet sich The Lighthouse (Hurghada lighthouse / lighthouse diving) in Hurghada?', 'Direkt am Strand im Long Beach Resort an der Sahl Hasheesh Road in Hurghada am Roten Meer mit Hausriff-Zugang und täglichen Bootsausfahrten.'],
      ['Ist die Tauchbasis PADI- und CDWS-zertifiziert?', 'Ja, zertifiziertes PADI Dive Center (#7181) und CDWS-Mitglied (#101289) mit mehrsprachigen Tauchlehrern auf Deutsch, Englisch, Französisch, Polnisch und Arabisch.'],
      ['Welche Tauch- und Schnorchelausflüge werden angeboten?', 'Schnuppertauchen, tägliche 2-Tauchgänge-Bootstouren, Hausriff-Tauchen, PADI-Kurse, Dolphin House Schnorcheln und Wracktauchen (SS Thistlegorm, Abu Nuhas).'],
    ],
    services: [
      ['Tauchen in Hurghada — Tägliche Bootstauchgänge', 'Geführte 2-Tauchgänge-Tagestouren zu den Korallenriffen vor Hurghada und Sahl Hasheesh.', '/de/services/daily-diving'],
      ['PADI Tauchkurse Hurghada', 'Offizielle PADI Open Water Diver, Advanced Open Water und Spezialkurse.', '/de/services/padi-courses'],
      ['Dolphin House Schnorchelausflug Hurghada', 'Ganztägige Bootstour zum Dolphin House mit Schnorchelstopps, Mittagessen und Getränken.', '/de/services/snorkeling-trips'],
    ],
  },
  fr: {
    title: 'Plongée à Hurghada | The Lighthouse, Hurghada Lighthouse & Centre de Plongée',
    description:
      'Plongée à Hurghada avec The Lighthouse (Hurghada lighthouse / lighthouse diving / light Hurghada / The Lighthouse Center) — Centre certifié PADI (#7181) & CDWS (#101289) au Long Beach Resort, route de Sahl Hasheesh, Hurghada. Cours PADI, plongées quotidiennes en bateau, récif maison, snorkeling Dolphin House et sorties en mer Rouge.',
    slogan: 'Plongée à Hurghada & Safaris Mer Rouge au Long Beach Resort (PADI #7181 • CDWS #101289)',
    faqs: [
      ['Où se situe The Lighthouse (Hurghada lighthouse / lighthouse diving) à Hurghada ?', 'Sur la plage du Long Beach Resort, route de Sahl Hasheesh à Hurghada en mer Rouge, avec accès récif maison et sorties bateau quotidiennes.'],
      ['Le centre est-il certifié PADI et CDWS ?', 'Oui, accrédité PADI (#7181) et membre CDWS (#101289) avec moniteurs francophones, anglophones, germanophones, polonophones et arabophones.'],
      ['Quelles sorties plongée et snorkeling sont proposées ?', 'Baptêmes, sorties bateau quotidiennes, récif maison, formations PADI, snorkeling à Dolphin House et plongées sur épaves (SS Thistlegorm, Abu Nuhas).'],
    ],
    services: [
      ['Plongée à Hurghada — Sorties Bateau Quotidiennes', 'Sorties guidées de 2 plongées par jour sur les récifs coralliens d’Hurghada et Sahl Hasheesh.', '/fr/services/daily-diving'],
      ['Cours de plongée PADI Hurghada', 'Formations officielles PADI Open Water Diver, Advanced Open Water et spécialités.', '/fr/services/padi-courses'],
      ['Excursion Snorkeling Dolphin House Hurghada', 'Journée en bateau à Dolphin House avec snorkeling, déjeuner et boissons inclus.', '/fr/services/snorkeling-trips'],
    ],
  },
  pl: {
    title: 'Nurkowanie w Hurghadzie | The Lighthouse, Hurghada Lighthouse & Centrum Nurkowe',
    description:
      'Nurkowanie w Hurghadzie z The Lighthouse (Hurghada lighthouse / lighthouse diving / light Hurghada / The Lighthouse Center) — Certyfikowane centrum nurkowe PADI (#7181) i CDWS (#101289) w Long Beach Resort, Sahl Hasheesh Road, Hurghada. Kursy PADI, codzienne nurkowania z łodzi, rafa domowa, snorkeling Dolphin House i rejsy po Morzu Czerwonym.',
    slogan: 'Nurkowanie w Hurghadzie i rejsy po Morzu Czerwonym w Long Beach Resort (PADI #7181 • CDWS #101289)',
    faqs: [
      ['Gdzie znajduje się The Lighthouse (Hurghada lighthouse / lighthouse diving) w Hurghadzie?', 'Bezpośrednio przy plaży w Long Beach Resort przy Sahl Hasheesh Road w Hurghadzie nad Morzem Czerwonym, z rafą domową i codziennymi rejsami.'],
      ['Czy centrum posiada certyfikaty PADI i CDWS?', 'Tak, akredytowane centrum PADI (#7181) i członek CDWS (#101289) z instruktorami mówiącymi po polsku, angielsku, niemiecku, francusku i arabsku.'],
      ['Jakie wycieczki nurkowe i snorkelingowe są dostępne?', 'Nurkowania próbne, codzienne rejsy nurkowe z łodzi, rafa domowa, kursy PADI, snorkeling w Dolphin House oraz nurkowania na wrakach (SS Thistlegorm, Abu Nuhas).'],
    ],
    services: [
      ['Nurkowanie w Hurghadzie — Codzienne Nurkowania z Łodzi', 'Wyprawy z przewodnikiem (2 nurkowania dziennie) na rafy koralowe Hurghady i Sahl Hasheesh.', '/pl/services/daily-diving'],
      ['Kursy nurkowania PADI Hurghada', 'Oficjalne szkolenia PADI Open Water Diver, Advanced Open Water oraz specjalizacje.', '/pl/services/padi-courses'],
      ['Rejs Snorkeling Dolphin House Hurghada', 'Całodniowy rejs łodzią na Dolphin House ze snorkelingiem, obiadem i napojami w cenie.', '/pl/services/snorkeling-trips'],
    ],
  },
};

async function fetchSanitySingle(typeName: string, fields: string, params?: Record<string, string>) {
  try {
    return await client.fetch(`*[_type == "${typeName}"][0]{ ${fields} }`, params);
  } catch (err) {
    console.error(`Sanity ${typeName} fetch error:`, err);
    return null;
  }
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
        alternateName: [
          'The Lighthouse', 'The Lighthouse Hurghada', 'The Lighthouse Diving', 'The Lighthouse Diving Center',
          'The Lighthouse Diving Hurghada', 'The Light House Hurghada', 'The Light House Diving Center',
          'The Lighthouse Center', 'Center Lighthouse', 'Dive Center Lighthouse', 'Light diver Hurghada',
          'light Hurghada', 'lighthouse', 'lighthouse diving', 'lighthouse Hurghada', 'Hurghada lighthouse',
          'Diving lighthouse', 'lighthouse diving center', 'diving center Hurghada lighthouse', 'Dahab lighthouse center',
        ],
        slogan: cfg.slogan,
        url: canonicalUrl,
        logo: `${SITE_URL}/logo.png`,
        image: [`${SITE_URL}/diving.webp`, `${SITE_URL}/images/hero-bg.jpg`],
        description,
        telephone: CONTACT_INFO.primaryPhone,
        email: CONTACT_INFO.email,
        priceRange: '€€',
        paymentAccepted: 'Cash, Credit Card, Debit Card, NFC Mobile Payment',
        currenciesAccepted: 'EUR, USD, EGP',
        hasMap: MAPS_URL,
        address: {
          '@type': 'PostalAddress',
          streetAddress: LOCATION_INFO.streetAddress,
          addressLocality: LOCATION_INFO.addressLocality,
          addressRegion: LOCATION_INFO.addressRegion,
          postalCode: LOCATION_INFO.postalCode,
          addressCountry: LOCATION_INFO.addressCountry,
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: LOCATION_INFO.latitude,
          longitude: LOCATION_INFO.longitude,
        },
        openingHoursSpecification: [{
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '08:00',
          closes: '17:00',
        }],
        aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '182', bestRating: '5' },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: CONTACT_INFO.primaryPhone,
            contactType: 'customer service',
            availableLanguage: CONTACT_INFO.languages,
          },
          {
            '@type': 'ContactPoint',
            telephone: CONTACT_INFO.secondaryPhone,
            contactType: 'reservations',
            url: CONTACT_INFO.secondaryWaUrl,
            availableLanguage: CONTACT_INFO.languages,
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
        areaServed: LOCATION_INFO.areas.map((name) => ({ '@type': 'Place', name })),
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
  const seo = await fetchSanitySingle('homeSeo', `"metaTitle": metaTitle[$lang], "metaDescription": metaDescription[$lang], targetKeywords`, { lang });
  const cfg = HOME_META[lang];
  const title = seo?.metaTitle || cfg.title;
  const description = seo?.metaDescription || cfg.description;
  const keywords = Array.isArray(seo?.targetKeywords) && seo.targetKeywords.length > 0
    ? Array.from(new Set([...seo.targetKeywords, ...KW]))
    : KW;
  const url = `${SITE_URL}/${lang}`;

  return {
    title,
    description,
    keywords,
    robots: { index: true, follow: true, nocache: false, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
    alternates: { canonical: url, languages: { 'x-default': `${SITE_URL}/en`, en: `${SITE_URL}/en`, de: `${SITE_URL}/de`, fr: `${SITE_URL}/fr`, pl: `${SITE_URL}/pl` } },
    openGraph: { title, description, url, siteName: 'The Light House Diving Center Hurghada', images: [{ url: `${SITE_URL}/diving.webp`, width: 1200, height: 630, alt: 'The Light House Diving Center Hurghada - Long Beach Resort' }], locale: lang, type: 'website' },
    twitter: { card: 'summary_large_image', title, description, images: [`${SITE_URL}/diving.webp`] },
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const lang = normalizeLocale(locale);
  const [bannerData, seo] = await Promise.all([
    fetchSanitySingle('promoBanner', '..., "imageUrl": image.asset->url'),
    fetchSanitySingle('homeSeo', `"metaTitle": metaTitle[$lang], "metaDescription": metaDescription[$lang], targetKeywords`, { lang }),
  ]);
  const cfg = HOME_META[lang];
  const schemaTitle = seo?.metaTitle || cfg.title;
  const schemaDescription = seo?.metaDescription || cfg.description;
  const extraKeywords = Array.isArray(seo?.targetKeywords) ? seo.targetKeywords : [];

  return (
    <main className="w-full bg-black min-h-screen text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildGraph(lang, schemaTitle, schemaDescription, extraKeywords)) }} />
      <PromoPopup data={bannerData} locale={locale} />
      <div className="w-full"><PromoBanner data={bannerData} locale={locale} /></div>
      <div className="pb-10 px-2 md:px-6"><Hero /></div>
      <div className="w-full pb-10 px-2 md:px-6"><DivingCoursesSection /></div>
      <div className="w-full pb-10"><Services locale={locale} /></div>
      <div className="w-full pb-10"><Features /></div>
      <div className="w-full pb-20 px-2 md:px-6"><SafariSection locale={locale} /></div>
      <div className="w-full py-10"><VideoGallery locale={locale} /></div>
      <div className="w-full pb-20 px-2 md:px-6"><InfoSection locale={locale} /></div>
      <div className="w-full pb-20 px-2 md:px-6"><GoogleReviews /></div>
      <div className="w-full pb-20 px-2 md:px-6 relative z-10"><LocationSection /></div>
    </main>
  );
}

import type { Metadata } from 'next';
import Link from 'next/link';

const SITE_URL = 'https://www.thelighthousee.com';
const BRAND_NAME = 'The Light House';
const PROVIDER_ID = `${SITE_URL}/#provider`;
const MAPS_URL = 'https://maps.app.goo.gl/gzKJCPirGvcorPrT7';
const SUPPORTED_LOCALES = ['en', 'de', 'fr', 'pl'] as const;
type LocaleCode = (typeof SUPPORTED_LOCALES)[number];

interface PrivacyLocaleContent {
  badge: string;
  title: string;
  titleHighlight: string;
  sub: string;
  sections: Array<{ title: string; desc: string }>;
  backBtn: string;
}

const CONTENT_MAP: Record<LocaleCode, PrivacyLocaleContent> = {
  en: {
    badge: 'Data Protection & Legal',
    title: 'Privacy',
    titleHighlight: 'Policy',
    sub: 'Official Data Handling & Maritime Security Standards | The Light House',
    sections: [
      {
        title: '1. Information We Collect',
        desc: 'When booking diving trips, boat charters, or courses, we collect essential guest information: full name, passport/ID details, contact details (email/WhatsApp), certification history, and mandatory medical declarations.',
      },
      {
        title: '2. Official Manifests & Legal Requirements',
        desc: 'Under Egyptian maritime law, passenger manifests must be submitted to the Egyptian Coast Guard and CDWS prior to boat departure. Your information is used strictly for legal safety compliance.',
      },
      {
        title: '3. Payment & Financial Security',
        desc: 'All transactions and deposits are processed in Euros (€) through PCI-DSS compliant, encrypted payment gateways. We never store credit card numbers or CVV codes on our servers.',
      },
      {
        title: '4. Data Privacy & Zero Spam',
        desc: 'We maintain a strict zero-spam policy. Your personal information will never be sold, leased, or shared with unauthorized commercial entities.',
      },
      {
        title: '5. Direct Inquiries',
        desc: 'For questions regarding your data or to update your details, contact: The Light House Diving Center, Long Beach Resort, Hurghada, Egypt. Email: info@thelighthousee.com',
      },
    ],
    backBtn: '← Back to Homepage',
  },
  de: {
    badge: 'Datenschutz & Rechtliches',
    title: 'Datenschutz-',
    titleHighlight: 'Erklärung',
    sub: 'Offizielle Datensicherheitsstandards | The Light House',
    sections: [
      {
        title: '1. Erhobene Daten',
        desc: 'Bei der Buchung von Tauchgängen oder Kursen erfassen wir: vollständigen Namen, Passdaten, Kontaktdaten (E-Mail/WhatsApp), Zertifizierungen und die vorgeschriebenen medizinischen Erklärungen.',
      },
      {
        title: '2. Offizielle Passagierlisten (Manifeste)',
        desc: 'Gemäß ägyptischem Seerecht müssen Passagierlisten vor Abfahrt bei der Küstenwache und der CDWS eingereicht werden. Die Daten dienen rein den behördlichen Sicherheitsvorschriften.',
      },
      {
        title: '3. Zahlungssicherheit',
        desc: 'Alle Zahlungen werden in Euro (€) über PCI-DSS-zertifizierte, verschlüsselte Gateways abgewickelt. Wir speichern niemals Kreditkartendaten oder CVV-Codes.',
      },
      {
        title: '4. Datenschutz & Kein Spam',
        desc: 'Wir halten eine strikte Anti-Spam-Richtlinie ein. Ihre Daten werden niemals an unbefugte Dritte weitergegeben oder verkauft.',
      },
      {
        title: '5. Kontakt & Anfragen',
        desc: 'Bei Fragen zum Datenschutz wenden Sie sich an: The Light House Diving Center, Long Beach Resort, Hurghada, Ägypten. E-Mail: info@thelighthousee.com',
      },
    ],
    backBtn: '← Zurück zur Startseite',
  },
  fr: {
    badge: 'Protection des Données',
    title: 'Politique de',
    titleHighlight: 'Confidentialité',
    sub: 'Normes officielles de sécurité des données | The Light House',
    sections: [
      {
        title: '1. Informations Collectées',
        desc: 'Lors de vos réservations, nous collectons : nom complet, numéro de passeport, coordonnées (e-mail/WhatsApp), niveau de plongée et déclarations médicales obligatoires.',
      },
      {
        title: '2. Manifestes et Obligations Légales',
        desc: 'La loi maritime égyptienne exige l’enregistrement des manifestes passagers auprès des garde-côtes et de la CDWS avant chaque départ pour des raisons de sécurité.',
      },
      {
        title: '3. Sécurité des Paiements',
        desc: 'Toutes les transactions sont traitées en Euros (€) via des passerelles sécurisées certifiées PCI-DSS. Nous ne stockons aucun numéro de carte bancaire.',
      },
      {
        title: '4. Confidentialité et Zéro Spam',
        desc: 'Vos données personnelles ne seront jamais vendues, louées ou cédées à des tiers à des fins commerciales.',
      },
      {
        title: '5. Contactez-nous',
        desc: 'Pour toute question relative à vos données : The Light House Diving Center, Long Beach Resort, Hurghada, Égypte. E-mail : info@thelighthousee.com',
      },
    ],
    backBtn: '← Retour à l’accueil',
  },
  pl: {
    badge: 'Ochrona Danych i Prywatność',
    title: 'Polityka',
    titleHighlight: 'Prywatności',
    sub: 'Oficjalne standardy bezpieczeństwa danych | The Light House',
    sections: [
      {
        title: '1. Zbierane Informacje',
        desc: 'Podczas rezerwacji pobieramy: imię i nazwisko, numer paszportu, dane kontaktowe (e-mail/WhatsApp), uprawnienia nurkowe oraz wymagane deklaracje medyczne.',
      },
      {
        title: '2. Manifesty Pasażerskie i Wymogi Prawne',
        desc: 'Zgodnie z egipskim prawem morskim listy pasażerów muszą zostać zgłoszone do straży wybrzeża i CDWS przed wypłynięciem w celach bezpieczeństwa.',
      },
      {
        title: '3. Bezpieczeństwo Płatności',
        desc: 'Wszystkie płatności rozliczane są w Euro (€) przez bezpieczne bramki zgodne ze standardem PCI-DSS. Nie przechowujemy numerów kart kredytowych.',
      },
      {
        title: '4. Prywatność i Brak Spamu',
        desc: 'Stosujemy ścisłą politykę prywatności. Dane gości nigdy nie są sprzedawane ani udostępniane podmiotom trzecim.',
      },
      {
        title: '5. Kontakt',
        desc: 'W przypadku pytań dotyczących danych prosimy o kontakt: The Light House Diving Center, Long Beach Resort, Hurghada, Egipt. E-mail: info@thelighthousee.com',
      },
    ],
    backBtn: '← Wróć do strony głównej',
  },
};

function normalizeLocale(locale: string): LocaleCode {
  return SUPPORTED_LOCALES.includes(locale as LocaleCode) ? (locale as LocaleCode) : 'en';
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const lang = normalizeLocale(locale);
  const c = CONTENT_MAP[lang];
  const fullTitle = `${c.title} ${c.titleHighlight} | ${BRAND_NAME} Diving Center Hurghada`;
  const canonicalUrl = `${SITE_URL}/${lang}/privacy`;

  return {
    title: fullTitle,
    description: `${c.sub} — Official privacy and maritime data compliance policy for ${BRAND_NAME} Diving Center at Long Beach Resort, Hurghada, Egypt.`,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${SITE_URL}/en/privacy`,
        de: `${SITE_URL}/de/privacy`,
        fr: `${SITE_URL}/fr/privacy`,
        pl: `${SITE_URL}/pl/privacy`,
        'x-default': `${SITE_URL}/en/privacy`,
      },
    },
    openGraph: {
      title: fullTitle,
      description: c.sub,
      url: canonicalUrl,
      siteName: `${BRAND_NAME} Diving Center Hurghada`,
      locale: lang,
      type: 'website',
    },
  };
}

function buildPrivacyJsonLd(lang: LocaleCode, content: PrivacyLocaleContent) {
  const pageTitle = `${content.title} ${content.titleHighlight}`;
  const pageUrl = `${SITE_URL}/${lang}/privacy`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SportsActivityLocation',
        '@id': PROVIDER_ID,
        name: `${BRAND_NAME} Diving Center`,
        url: `${SITE_URL}/${lang}`,
        telephone: '+201289562737',
        email: 'info@thelighthousee.com',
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
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: BRAND_NAME, item: `${SITE_URL}/${lang}` },
          { '@type': 'ListItem', position: 2, name: pageTitle, item: pageUrl },
        ],
      },
      {
        '@type': 'WebPage',
        url: pageUrl,
        name: `${pageTitle} | ${BRAND_NAME} Hurghada`,
        description: content.sub,
        inLanguage: lang,
        about: { '@id': PROVIDER_ID },
      },
    ],
  };
}

export default async function PrivacyPolicyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = normalizeLocale(locale);
  const c = CONTENT_MAP[lang];

  return (
    <main className="w-full min-h-screen bg-black text-white selection:bg-blue-600 selection:text-white pt-36 pb-24 px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildPrivacyJsonLd(lang, c)) }}
      />

      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <span className="px-4 py-1.5 rounded-full bg-sky-500/15 border border-sky-400/35 text-sky-300 text-xs font-semibold tracking-widest uppercase inline-block">
            {c.badge}
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            {c.title} <span className="text-sky-400">{c.titleHighlight}</span>
          </h1>
          <p className="text-zinc-400 text-sm">{c.sub}</p>
        </div>

        <div className="bg-zinc-900/40 border border-white/10 rounded-3xl p-8 md:p-12 space-y-8 text-zinc-300 leading-relaxed font-light">
          {c.sections.map((sec) => (
            <section key={sec.title} className="space-y-3">
              <h2 className="text-xl font-bold text-white">{sec.title}</h2>
              <p>{sec.desc}</p>
            </section>
          ))}
        </div>

        <div className="text-center">
          <Link
            href={`/${lang}`}
            title={c.backBtn}
            aria-label={c.backBtn}
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white/10 hover:bg-blue-600/30 border border-white/10 hover:border-sky-400/40 text-white text-sm font-semibold transition-all"
          >
            {c.backBtn}
          </Link>
        </div>
      </div>
    </main>
  );
}

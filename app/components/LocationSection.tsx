import { useTranslations } from 'next-intl';
import {
  FaWhatsapp,
  FaFacebookF,
  FaYoutube,
  FaInstagram,
  FaTiktok,
  FaTripadvisor,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaDirections,
  FaClock,
  FaCertificate,
  FaStar,
} from 'react-icons/fa';

const LATITUDE = 27.0831464;
const LONGITUDE = 33.8600943;
const WHATSAPP_URL = 'https://wa.me/201036930803';
const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/gzKJCPirGvcorPrT7';
const GOOGLE_REVIEWS_URL = 'https://g.page/r/Ce5BwiKcBEpPEBM/review';
const PADI_URL = 'https://www.padi.com/dive-center/egypt/the-lighthouse-diving-center/';
const CDWS_URL = 'https://www.cdws.travel/members/safari-boats/hurghada/thelighthouse/7181';

const SOCIAL_PROFILES = [
  { name: 'WhatsApp', href: WHATSAPP_URL, icon: <FaWhatsapp className="text-lg" /> },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61594850792813',
    icon: <FaFacebookF className="text-base" />,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/thelighthouse_hurghada/',
    icon: <FaInstagram className="text-lg" />,
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@thelighthouse_hurghada',
    icon: <FaTiktok className="text-base" />,
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@TheLightHouse-v8b',
    icon: <FaYoutube className="text-lg" />,
  },
  {
    name: 'Tripadvisor',
    href: 'https://www.tripadvisor.com/Attraction_Review-g27118717-d34863356-Reviews-The_Light_House_Diving_Center-Hurghada_1_Hurghada_Red_Sea_and_Sinai.html',
    icon: <FaTripadvisor className="text-lg" />,
  },
];

interface FaqEntry {
  question: string;
  answer: string;
}

const LOCALIZED_FAQS: Record<string, FaqEntry[]> = {
  en: [
    {
      question: 'Where is The Light House Diving Center located in Hurghada?',
      answer:
        'The Light House Diving Center is located directly inside Long Beach Resort on Sahl Hasheesh Road, Hurghada, Red Sea Governorate, Egypt—offering immediate house reef access and daily boat departures.',
    },
    {
      question: 'Is The Light House Diving Center officially PADI and CDWS certified?',
      answer:
        'Yes. We are an officially accredited PADI Dive Center and a registered member of the Egyptian Chamber of Diving and Watersports (CDWS Member #7181) in Hurghada.',
    },
    {
      question: 'Can beginners without a diving license dive in Hurghada with you?',
      answer:
        'Yes. Our Introductory Diving (Discover Scuba Diving) experience takes beginners to 6–8 meters depth with full scuba equipment and dedicated one-on-one PADI instructor supervision.',
    },
    {
      question: 'Which famous Red Sea shipwrecks and reefs can I dive from Hurghada?',
      answer:
        'We organize guided diving excursions to legendary Red Sea sites including SS Thistlegorm, Salem Express, Abu Nuhas Reef (Giannis D and Carnatic), Marina Reef, and Hurghada coral gardens.',
    },
    {
      question: 'Do you offer snorkeling trips, boat sea safaris, and PADI courses?',
      answer:
        'Yes. Alongside daily two-tank boat dives and house reef dives, we run PADI Open Water, Advanced, Rescue, Divemaster, specialty courses, guided snorkeling trips, and Red Sea boat safaris.',
    },
    {
      question: 'Do you serve guests staying in Sahl Hasheesh, Makadi Bay, and Hurghada hotels?',
      answer:
        'Yes. While our base is inside Long Beach Resort Hurghada, we welcome divers and snorkelers from Sahl Hasheesh, Makadi Bay, and across Hurghada with multilingual instructors in English, German, French, Polish, and Arabic.',
    },
  ],
  de: [
    {
      question: 'Wo befindet sich The Light House Diving Center in Hurghada?',
      answer:
        'Unsere Tauchbasis liegt direkt im Long Beach Resort an der Sahl Hasheesh Road in Hurghada, Rotes Meer, Ägypten, mit direktem Zugang zum Hausriff und täglichen Bootsausfahrten.',
    },
    {
      question: 'Ist die Tauchschule offiziell PADI- und CDWS-zertifiziert?',
      answer:
        'Ja, The Light House Diving Center ist ein offizielles PADI Dive Center und akkreditiertes Mitglied der ägyptischen Tauchsportkammer CDWS (Mitgliedsnummer #7181).',
    },
    {
      question: 'Können Anfänger ohne Tauchschein in Hurghada tauchen?',
      answer:
        'Ja, beim Schnuppertauchen (Discover Scuba Diving) tauchen Einsteiger in 6–8 Metern Tiefe mit kompletter Ausrüstung und persönlicher 1:1-Betreuung durch einen PADI Tauchlehrer.',
    },
    {
      question: 'Welche Wracks und Riffe im Roten Meer werden angefahren?',
      answer:
        'Wir bieten geführte Tauchtouren zu weltberühmten Wracks wie der SS Thistlegorm, Salem Express, Abu Nuhas (Giannis D & Carnatic) sowie zum Marina Reef und den Riffen vor Hurghada.',
    },
  ],
  fr: [
    {
      question: 'Où se situe The Light House Diving Center à Hurghada ?',
      answer:
        'Notre centre de plongée est situé directement au sein du Long Beach Resort, route de Sahl Hasheesh à Hurghada, Mer Rouge, Égypte, avec accès direct au récif maison.',
    },
    {
      question: 'Le centre est-il certifié PADI et CDWS ?',
      answer:
        'Oui, nous sommes un centre de plongée PADI officiel et membre accrédité de la Chambre Égyptienne de Plongée et des Sports Nautiques (CDWS #7181).',
    },
    {
      question: 'Les débutants sans brevet peuvent-ils plonger à Hurghada ?',
      answer:
        'Oui, notre baptême de plongée (Discover Scuba Diving) se déroule entre 6 et 8 mètres de profondeur avec équipement complet et moniteur PADI dédié.',
    },
    {
      question: 'Quelles épaves et excursions en Mer Rouge proposez-vous ?',
      answer:
        'Nous organisons des sorties plongée vers SS Thistlegorm, Salem Express, Abu Nuhas (Giannis D et Carnatic), Marina Reef, ainsi que des sorties snorkeling et safaris en mer.',
    },
  ],
  pl: [
    {
      question: 'Gdzie znajduje się The Light House Diving Center w Hurghadzie?',
      answer:
        'Nasze centrum nurkowe mieści się bezpośrednio na terenie Long Beach Resort przy drodze Sahl Hasheesh w Hurghadzie nad Morzem Czerwonym w Egipcie.',
    },
    {
      question: 'Czy centrum posiada certyfikację PADI oraz CDWS?',
      answer:
        'Tak, jesteśmy oficjalnym centrum nurkowym PADI oraz licencjonowanym członkiem Egipskiej Izby Nurkowania i Sportów Wodnych (CDWS #7181).',
    },
    {
      question: 'Czy osoby początkujące bez licencji mogą nurkować w Hurghadzie?',
      answer:
        'Tak, oferujemy nurkowanie zapoznawcze (Discover Scuba Diving) na głębokości 6–8 metrów z pełnym sprzętem i indywidualną opieką instruktora PADI.',
    },
    {
      question: 'Jakie wraki i rafy Morza Czerwonego odwiedzacie?',
      answer:
        'Organizujemy wyprawy wrakowe na SS Thistlegorm, Salem Express, Abu Nuhas (Giannis D i Carnatic), Marina Reef, a także rejsy snorkelingowe i safari morskie.',
    },
  ],
};

const ICON_BADGE_CLASS =
  'p-3 bg-blue-600/20 border border-blue-600/40 text-blue-400 rounded-2xl shrink-0';

const SOCIAL_LINK_CLASS =
  'w-11 h-11 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center text-zinc-300 hover:text-white hover:bg-blue-600 hover:border-blue-500 transition-all duration-300 shadow-lg';

export default function LocationSection({ locale = 'en' }: { locale?: string }) {
  const t = useTranslations('Location');
  const isRtl = locale === 'ar';
  const activeFaqs = LOCALIZED_FAQS[locale] || LOCALIZED_FAQS.en;

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: activeFaqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <section
      id="location"
      aria-labelledby="location-section-heading"
      className="w-full bg-black text-white py-28 px-6 relative overflow-hidden border-t border-white/10"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/15 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-400 bg-blue-950/50 border border-blue-500/30 px-4 py-1.5 rounded-full mb-4">
            Long Beach Resort • Sahl Hasheesh Road • Hurghada
          </span>
          <h2
            id="location-section-heading"
            className="text-3xl md:text-5xl font-extrabold mb-4"
          >
            {t('titlePart1')} <span className="text-blue-500">{t('titlePart2')}</span>
          </h2>
          <p className="text-zinc-300 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch [perspective:1200px]">
          <div className="bg-zinc-900/80 backdrop-blur-2xl border border-white/15 p-8 md:p-10 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.8)] transform lg:-rotate-y-2 hover:rotate-y-0 transition-transform duration-700 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4 mb-6">
                <h3 className="text-2xl font-bold text-white">
                  {t('centerName')} — Hurghada
                </h3>
                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="4.9/5 based on 182 Google Reviews"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 bg-amber-500/10 border border-amber-400/30 px-3 py-1 rounded-full hover:bg-amber-500/20 transition-colors"
                >
                  <FaStar className="text-amber-400" />
                  <span>4.9 / 5 (182 Reviews)</span>
                </a>
              </div>

              <address className="not-italic space-y-5">
                <div className="flex items-start gap-4">
                  <div className={ICON_BADGE_CLASS}>
                    <FaMapMarkerAlt className="text-xl" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">{t('officialAddress')}</h4>
                    <p className="text-zinc-300 text-sm leading-relaxed">
                      {t('addressText')}
                    </p>
                    <p className="text-blue-300 text-xs mt-1 font-medium">
                      Long Beach Resort, Sahl Hasheesh Road, Hurghada, Red Sea 84511, Egypt
                    </p>
                    <p className="text-zinc-400 text-xs mt-1">
                      Service Areas: Hurghada • Sahl Hasheesh • Makadi Bay • Red Sea
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className={ICON_BADGE_CLASS}>
                    <FaPhoneAlt className="text-xl" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">{t('phoneTitle')}</h4>
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="WhatsApp & Phone +20 103 693 0803"
                      aria-label="Phone and WhatsApp +20 103 693 0803"
                      className="text-blue-400 hover:text-blue-300 font-mono text-lg transition-colors block"
                    >
                      +20 103 693 0803
                    </a>
                    <a
                      href="mailto:thelighthouse2027@gmail.com"
                      className="text-zinc-300 hover:text-white text-xs transition-colors"
                    >
                      thelighthouse2027@gmail.com
                    </a>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div className="flex items-start gap-3 bg-black/40 border border-white/10 rounded-2xl p-3.5">
                    <FaClock className="text-blue-400 text-lg mt-0.5 shrink-0" />
                    <div>
                      <span className="block text-xs font-semibold text-white">Opening Hours</span>
                      <span className="text-xs text-zinc-300">Daily 08:00 – 17:00 (GMT+2)</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-black/40 border border-white/10 rounded-2xl p-3.5">
                    <FaCertificate className="text-blue-400 text-lg mt-0.5 shrink-0" />
                    <div>
                      <span className="block text-xs font-semibold text-white">Official License</span>
                      <span className="text-xs text-zinc-300">
                        <a
                          href={PADI_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-blue-400 underline underline-offset-2"
                        >
                          PADI
                        </a>{' '}
                        &amp;{' '}
                        <a
                          href={CDWS_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-blue-400 underline underline-offset-2"
                        >
                          CDWS #7181
                        </a>
                      </span>
                    </div>
                  </div>
                </div>
              </address>
            </div>

            <div>
              <h4 className="font-semibold mb-3 text-xs uppercase tracking-wider text-zinc-400">
                {t('connect')}
              </h4>
              <div className="flex flex-wrap items-center gap-3">
                {SOCIAL_PROFILES.map((profile) => (
                  <a
                    key={profile.name}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`${profile.name} — The Light House Diving Center Hurghada`}
                    aria-label={profile.name}
                    className={SOCIAL_LINK_CLASS}
                  >
                    {profile.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="relative w-full min-h-[450px] lg:h-full rounded-3xl overflow-hidden border-2 border-blue-600/40 shadow-[0_30px_70px_rgba(37,99,235,0.35)] bg-zinc-900 group">
            <div className="absolute inset-0 border border-white/20 rounded-3xl pointer-events-none z-10 shadow-[inset_0_0_30px_rgba(37,99,235,0.25)]" />

            <iframe
              title="The Light House Diving Center Hurghada — Long Beach Resort Map"
              src={`https://www.google.com/maps?q=${LATITUDE},${LONGITUDE}&hl=${
                isRtl ? 'ar' : locale
              }&z=16&output=embed`}
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'contrast(1.15) saturate(1.2)' }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[450px] transition-transform duration-700 group-hover:scale-105"
            />

            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              title={`${t('directions')} — The Light House Diving Center Hurghada`}
              aria-label={t('directions')}
              className="absolute bottom-4 right-4 z-20 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-2xl font-semibold text-sm flex items-center gap-2 shadow-2xl transition-all duration-300 transform hover:-translate-y-1 active:scale-95 cursor-pointer"
            >
              <FaDirections className="text-lg" />
              <span>{t('directions')}</span>
            </a>
          </div>
        </div>

        {/* Localized FAQ Section + Schema for SEO & GEO */}
        <div className="mt-20 border-t border-white/10 pt-16">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-extrabold text-white">
              The Light House Diving Center — <span className="text-blue-500">Hurghada FAQ</span>
            </h3>
            <p className="text-zinc-400 text-sm mt-2">
              Scuba Diving, PADI Courses, Snorkeling &amp; Red Sea Safaris at Long Beach Resort, Hurghada
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeFaqs.map((faq) => (
              <article
                key={faq.question}
                className="bg-zinc-900/75 border border-white/10 hover:border-blue-500/40 rounded-2xl p-6 transition-colors"
              >
                <h4 className="text-white font-bold text-base mb-2.5 leading-snug">
                  {faq.question}
                </h4>
                <p className="text-zinc-300 text-sm leading-relaxed">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
          />
        </div>
      </div>
    </section>
  );
}

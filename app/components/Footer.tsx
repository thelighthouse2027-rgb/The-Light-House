'use client';

import { useId } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useTranslations, useLocale } from 'next-intl';
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaGlobe,
  FaStar,
} from 'react-icons/fa';

const WHATSAPP_URL = 'https://wa.me/201036930803';
const EMAIL_ADDRESS = 'thelighthouse2027@gmail.com';
const PHONE_DISPLAY = '+20 103 693 0803';

const CONTACT_CARD_CLASS =
  'flex items-center gap-3 bg-zinc-900/80 border border-blue-600/30 hover:border-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.15)] hover:shadow-[0_0_25px_rgba(37,99,235,0.4)] transition-all duration-300 px-5 py-3 rounded-2xl';

const SOCIAL_BTN_CLASS =
  'group flex items-center justify-center p-3 bg-zinc-900/80 border border-blue-600/30 hover:border-blue-400 hover:bg-blue-950/50 rounded-xl transition-all duration-300 shadow-[0_0_15px_rgba(37,99,235,0.15)] hover:shadow-[0_0_25px_rgba(37,99,235,0.4)] hover:-translate-y-0.5';

const NAV_TILE_CLASS =
  'bg-zinc-900/60 backdrop-blur-md border border-blue-600/20 shadow-[0_0_15px_rgba(37,99,235,0.05)] hover:border-blue-500 hover:bg-blue-950/40 hover:shadow-[0_0_25px_rgba(37,99,235,0.3)] text-zinc-200 hover:text-white transition-all duration-300 px-5 py-3 rounded-xl flex items-center justify-center text-sm font-semibold hover:-translate-y-1 text-center';

const SECTION_HEADING_CLASS =
  'text-xl font-bold text-white mb-6 border-b border-blue-600/30 pb-3 inline-block drop-shadow-[0_0_10px_rgba(37,99,235,0.6)]';

const LEGAL_LABELS: Record<string, { privacy: string; terms: string }> = {
  en: { privacy: 'Privacy Policy', terms: 'Terms & Refund Policy' },
  de: { privacy: 'Datenschutzerklärung', terms: 'AGB & Rückerstattung' },
  fr: { privacy: 'Politique de Confidentialité', terms: 'Conditions & Remboursement' },
  pl: { privacy: 'Polityka Prywatności', terms: 'Regulamin i Zwroty' },
};

const GUIDE_LINKS: Record<string, { divingGuide: string; beginnerGuide: string; guidesHeading: string }> = {
  en: {
    guidesHeading: 'Diving Guides & Articles',
    divingGuide: 'Scuba Diving in Hurghada Guide',
    beginnerGuide: 'Beginner Discover Scuba Diving',
  },
  de: {
    guidesHeading: 'Tauchguides & Artikel',
    divingGuide: 'Tauchen in Hurghada Guide',
    beginnerGuide: 'Schnuppertauchen für Einsteiger',
  },
  fr: {
    guidesHeading: 'Guides & Articles Plongée',
    divingGuide: 'Guide Plongée à Hurghada',
    beginnerGuide: 'Baptême de Plongée Débutants',
  },
  pl: {
    guidesHeading: 'Poradniki i Artykuły Nurkowe',
    divingGuide: 'Przewodnik Nurkowy w Hurghadzie',
    beginnerGuide: 'Nurkowanie dla Początkujących',
  },
};

export default function Footer() {
  const t = useTranslations('Footer');
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const igGradId = useId();

  const currentLegal = LEGAL_LABELS[locale] || LEGAL_LABELS.en;
  const currentGuides = GUIDE_LINKS[locale] || GUIDE_LINKS.en;

  const socialPlatforms = [
    {
      name: 'WhatsApp',
      href: WHATSAPP_URL,
      logo: (
        <svg viewBox="0 0 32 32" className="w-5 h-5 shrink-0" aria-hidden="true">
          <circle cx="16" cy="16" r="16" fill="#25D366" />
          <path
            fill="#FFF"
            d="M23.3 8.7A10.2 10.2 0 0 0 7.2 21l-1.4 5.2 5.3-1.4a10.2 10.2 0 0 0 12.2-16.1zm-7.3 15.8a8.5 8.5 0 0 1-4.3-1.2l-.3-.2-3.2.8.8-3.1-.2-.3a8.5 8.5 0 1 1 7.2 4zm4.7-6.4c-.3-.1-1.5-.8-1.8-.9-.2-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.2.2-.3.2-.6.1a7 7 0 0 1-2-1.3 7.6 7.6 0 0 1-1.4-1.8c-.1-.3 0-.4.1-.5l.4-.5.2-.4c.1-.2 0-.3 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.3s1 2.7 1.1 2.9c.1.2 2 3 4.8 4.2.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"
          />
        </svg>
      ),
    },
    {
      name: 'Facebook',
      href: 'https://www.facebook.com/profile.php?id=61594850792813',
      logo: (
        <svg viewBox="0 0 32 32" className="w-5 h-5 shrink-0" aria-hidden="true">
          <circle cx="16" cy="16" r="16" fill="#1877F2" />
          <path
            fill="#FFF"
            d="M21 17.5l.7-4.4h-4.2v-2.8c0-1.2.6-2.4 2.5-2.4h1.9V4.2S20.2 4 18.6 4c-3.4 0-5.6 2-5.6 5.8v3.3H9.2v4.4H13V28h4.5V17.5H21z"
          />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/thelighthouse_hurghada/',
      logo: (
        <svg viewBox="0 0 32 32" className="w-5 h-5 shrink-0" aria-hidden="true">
          <defs>
            <radialGradient id={igGradId} cx="30%" cy="107%" r="150%">
              <stop offset="0%" stopColor="#fdf497" />
              <stop offset="5%" stopColor="#fdf497" />
              <stop offset="45%" stopColor="#fd5949" />
              <stop offset="60%" stopColor="#d6249f" />
              <stop offset="90%" stopColor="#285AEB" />
            </radialGradient>
          </defs>
          <rect width="32" height="32" rx="8" fill={`url(#${igGradId})`} />
          <rect
            x="6.5"
            y="6.5"
            width="19"
            height="19"
            rx="5"
            fill="none"
            stroke="#FFF"
            strokeWidth="2.2"
          />
          <circle cx="16" cy="16" r="4.3" fill="none" stroke="#FFF" strokeWidth="2.2" />
          <circle cx="21.5" cy="10.5" r="1.3" fill="#FFF" />
        </svg>
      ),
    },
    {
      name: 'TikTok',
      href: 'https://www.tiktok.com/@thelighthouse_hurghada',
      logo: (
        <svg viewBox="0 0 32 32" className="w-5 h-5 shrink-0" aria-hidden="true">
          <rect width="32" height="32" rx="8" fill="#111115" />
          <path
            fill="#25F4EE"
            d="M21.2 11.4a5.2 5.2 0 0 1-3.1-3.4h-3v12.2a2.6 2.6 0 1 1-1.8-2.5v-3a5.6 5.6 0 1 0 4.8 5.5v-6.2a8.1 8.1 0 0 0 4.7 1.5v-3a5.2 5.2 0 0 1-1.6-1.1z"
          />
          <path
            fill="#FE2C55"
            d="M22.2 12.2a5.2 5.2 0 0 1-3.1-3.4h-3V21a2.6 2.6 0 1 1-1.8-2.5v-3a5.6 5.6 0 1 0 4.8 5.5v-6.2a8.1 8.1 0 0 0 4.7 1.5v-3a5.2 5.2 0 0 1-1.6-1.1z"
          />
          <path
            fill="#FFF"
            d="M21.7 11.8a5.2 5.2 0 0 1-3.1-3.4h-3v12.2a2.6 2.6 0 1 1-1.8-2.5v-3a5.6 5.6 0 1 0 4.8 5.5v-6.2a8.1 8.1 0 0 0 4.7 1.5v-3a5.2 5.2 0 0 1-1.6-1.1z"
          />
        </svg>
      ),
    },
    {
      name: 'YouTube',
      href: 'https://www.youtube.com/@TheLightHouse-v8b',
      logo: (
        <svg viewBox="0 0 32 32" className="w-5 h-5 shrink-0" aria-hidden="true">
          <rect x="2" y="6" width="28" height="20" rx="6" fill="#FF0000" />
          <polygon points="13,11 22,16 13,21" fill="#FFF" />
        </svg>
      ),
    },
    {
      name: 'TripAdvisor',
      href: 'https://www.tripadvisor.com.eg/Profile/thelighthousee?fid=1cc9f543-000a-4ed1-a83d-2baad59ed658',
      logo: (
        <svg viewBox="0 0 32 32" className="w-5 h-5 shrink-0" aria-hidden="true">
          <circle cx="16" cy="16" r="16" fill="#34E0A1" />
          <circle cx="11.2" cy="16.5" r="4.2" fill="#FFF" stroke="#0B1F17" strokeWidth="1.6" />
          <circle cx="20.8" cy="16.5" r="4.2" fill="#FFF" stroke="#0B1F17" strokeWidth="1.6" />
          <circle cx="11.2" cy="16.5" r="1.7" fill="#0B1F17" />
          <circle cx="20.8" cy="16.5" r="1.7" fill="#0B1F17" />
          <path d="M7 12.2c2.5-1.6 15.5-1.6 18 0" stroke="#0B1F17" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <polygon points="16,18 14.3,20.5 17.7,20.5" fill="#0B1F17" />
        </svg>
      ),
    },
  ];

  const quickLinks = [
    { name: t('about'), slug: 'about' },
    { name: t('services'), slug: 'services' },
    { name: t('media'), slug: 'media' },
    { name: t('exploreAndBook'), slug: 'search' },
    { name: t('contact'), slug: 'contact' },
  ];

  const serviceLinks = [
    { name: t('safari'), slug: 'services/safari' },
    { name: t('divingTrips'), slug: 'services/daily-diving' },
    { name: t('boatTrips'), slug: 'services/boat-trips' },
    { name: t('divingCourses'), slug: 'services/diving-courses' },
  ];

  const articleLinks = [
    {
      name: currentGuides.divingGuide,
      slug: 'scuba-diving-hurghada-reefs-boat-trips-courses',
    },
    {
      name: currentGuides.beginnerGuide,
      slug: 'beginner-scuba-diving-hurghada-discover-scuba-diving',
    },
  ];

  return (
    <footer
      className="relative w-full overflow-hidden bg-black/70 backdrop-blur-2xl border-t-2 border-blue-600/50 shadow-[0_-15px_50px_rgba(37,99,235,0.15)] mt-20"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8 relative z-10">
        <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-10 mb-12">
          {/* Brand Logo & Structured SEO/GEO Details */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 max-w-2xl">
            <div className="relative w-24 h-24 shrink-0 rounded-full bg-white p-1.5 border-2 border-blue-500/60 shadow-[0_0_25px_rgba(37,99,235,0.45)]">
              <div className="relative w-full h-full rounded-full overflow-hidden">
                <Image
                  src="/logoo.webp"
                  alt="The Light House Diving Center Hurghada Logo"
                  title="The Light House Diving Center Hurghada"
                  fill
                  sizes="96px"
                  className="object-contain"
                />
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-blue-300 bg-blue-950/70 border border-blue-500/35 px-3 py-1 rounded-full mb-2">
                  PADI #7181 &amp; CDWS #101289 • Hurghada
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight drop-shadow-md">
                  The Light House Hurghada
                </h2>
              </div>

              <p className="text-zinc-200 text-sm leading-relaxed max-w-xl">
                {t('description')}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <span className="px-3 py-1 rounded-lg bg-zinc-900/90 border border-blue-500/30 text-xs font-semibold text-blue-200">
                  PADI #7181
                </span>
                <span className="px-3 py-1 rounded-lg bg-zinc-900/90 border border-blue-500/30 text-xs font-semibold text-blue-200">
                  CDWS #101289
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-zinc-900/90 border border-blue-500/30 text-xs font-semibold text-white">
                  <FaStar className="text-blue-400 text-xs" aria-hidden="true" />
                  4.9 (182 Reviews)
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5 text-xs text-zinc-300 pt-1">
                <span className="inline-flex items-center gap-2">
                  <FaMapMarkerAlt className="text-blue-400 shrink-0" aria-hidden="true" />
                  <span>Long Beach Resort, Sahl Hasheesh Rd, Hurghada</span>
                </span>
                <a
                  href="https://www.thelighthousee.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-300 hover:text-white transition-colors font-medium"
                >
                  <FaGlobe className="text-blue-400 shrink-0" aria-hidden="true" />
                  <span>www.thelighthousee.com</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact & Social Platform Logos */}
          <div className="flex flex-col items-start xl:items-end gap-4 w-full xl:w-auto">
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                title={`Email Us: ${EMAIL_ADDRESS}`}
                aria-label="Email Us"
                className={CONTACT_CARD_CLASS}
              >
                <FaEnvelope className="text-blue-400 shrink-0" />
                <span className="text-zinc-100 text-sm font-medium">{EMAIL_ADDRESS}</span>
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                title={`Call Us: ${PHONE_DISPLAY}`}
                aria-label="Call Us"
                className={CONTACT_CARD_CLASS}
              >
                <FaPhoneAlt className="text-blue-400 shrink-0" />
                <span className="text-zinc-100 text-sm font-mono">{PHONE_DISPLAY}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {socialPlatforms.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={item.name}
                  aria-label={item.name}
                  className={SOCIAL_BTN_CLASS}
                >
                  {item.logo}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-blue-600/40 to-transparent mb-12" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h3 className={SECTION_HEADING_CLASS}>{t('quickLinksTitle')}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.slug}
                  href={`/${locale}/${link.slug}`}
                  title={link.name}
                  aria-label={link.name}
                  className={NAV_TILE_CLASS}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className={SECTION_HEADING_CLASS}>{t('servicesTitle')}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {serviceLinks.map((link) => (
                <Link
                  key={link.slug}
                  href={`/${locale}/${link.slug}`}
                  title={link.name}
                  aria-label={link.name}
                  className={NAV_TILE_CLASS}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className={SECTION_HEADING_CLASS}>{currentGuides.guidesHeading}</h3>
            <div className="grid grid-cols-1 gap-3">
              {articleLinks.map((link) => (
                <Link
                  key={link.slug}
                  href={`/${locale}/${link.slug}`}
                  title={link.name}
                  aria-label={link.name}
                  className={NAV_TILE_CLASS}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-blue-600/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-300 text-xs font-medium">
            © {new Date().getFullYear()} The Light House Hurghada. {t('rights')}
          </p>

          <div className="flex items-center gap-6 text-xs font-medium">
            <Link
              href={`/${locale}/privacy`}
              className="text-zinc-200 hover:text-blue-400 transition-colors underline-offset-4 hover:underline"
            >
              {currentLegal.privacy}
            </Link>
            <span className="text-zinc-400">|</span>
            <Link
              href={`/${locale}/terms`}
              className="text-zinc-200 hover:text-blue-400 transition-colors underline-offset-4 hover:underline"
            >
              {currentLegal.terms}
            </Link>
          </div>

          <p className="text-zinc-300 text-xs font-medium flex items-center gap-1">
            Made with{' '}
            <span className="text-blue-400 animate-pulse drop-shadow-[0_0_8px_rgba(37,99,235,0.8)]">
              💙
            </span>{' '}
            in Hurghada
          </p>
        </div>
      </div>
    </footer>
  );
}

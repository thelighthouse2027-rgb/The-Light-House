'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import Image from 'next/image';

const SITE_URL = 'https://www.thelighthousee.com';
const MAPS_URL = 'https://maps.app.goo.gl/gzKJCPirGvcorPrT7';
const SUPPORTED_LOCALES = ['en', 'de', 'fr', 'pl'] as const;
type LocaleCode = (typeof SUPPORTED_LOCALES)[number];

interface LocalizedText {
  en: string;
  de: string;
  fr: string;
  pl: string;
}

interface MediaItem {
  kind: 'photo' | 'video';
  src: string;
  poster: string;
  title: string;
  description?: string;
}

const GEO_KEYWORDS = [
  'The Light House Diving Center',
  'The Lighthouse Hurghada',
  'Diving in Hurghada',
  'Long Beach Resort Hurghada diving',
  'Sahl Hasheesh diving',
  'PADI #7181 Hurghada',
  'CDWS #101289 Hurghada',
  'Red Sea diving and snorkeling Hurghada',
];

const UI_TEXT: Record<string, LocalizedText> = {
  badge: {
    en: 'Media & Gallery Showcase • PADI #7181 & CDWS #101289',
    de: 'Medien & Galerie • PADI #7181 & CDWS #101289',
    fr: 'Médias & Galerie • PADI #7181 & CDWS #101289',
    pl: 'Multimedia i Galeria • PADI #7181 i CDWS #101289',
  },
  heading: {
    en: 'Explore Our Underwater World in Hurghada',
    de: 'Entdecken Sie unsere Unterwasserwelt in Hurghada',
    fr: 'Explorez notre monde sous-marin à Hurghada',
    pl: 'Odkryj nasz podwodny świat w Hurghadzie',
  },
  subheading: {
    en: 'Official photos and videos from daily boat dives, coral reefs, PADI courses, and Red Sea trips at Long Beach Resort, Hurghada with The Light House Diving Center.',
    de: 'Offizielle Fotos und Videos von täglichen Bootstauchgängen, Korallenriffen, PADI-Kursen und Ausflügen im Roten Meer am Long Beach Resort in Hurghada mit The Light House Diving Center.',
    fr: 'Photos et vidéos officielles de nos sorties bateau quotidiennes, récifs coralliens, cours PADI et excursions en mer Rouge au Long Beach Resort à Hurghada avec The Light House Diving Center.',
    pl: 'Oficjalne zdjęcia i filmy z codziennych nurkowań z łodzi, raf koralowych, kursów PADI i rejsów po Morzu Czerwonym w Long Beach Resort w Hurghadzie z The Light House Diving Center.',
  },
  photosTab: {
    en: '📸 Photo Gallery',
    de: '📸 Fotogalerie',
    fr: '📸 Galerie Photos',
    pl: '📸 Galeria Zdjęć',
  },
  videosTab: {
    en: '🎥 Video Gallery',
    de: '🎥 Videogalerie',
    fr: '🎥 Galerie Vidéos',
    pl: '🎥 Galeria Wideo',
  },
  expandHint: {
    en: 'Click to expand 🔍',
    de: 'Zum Vergrößern klicken 🔍',
    fr: 'Cliquer pour agrandir 🔍',
    pl: 'Kliknij, aby powiększyć 🔍',
  },
  playLabel: {
    en: 'Play Video',
    de: 'Video abspielen',
    fr: 'Lire la vidéo',
    pl: 'Odtwórz wideo',
  },
  closePreviewLabel: {
    en: 'Close preview',
    de: 'Vorschau schließen',
    fr: 'Fermer l’aperçu',
    pl: 'Zamknij podgląd',
  },
};

const PHOTO_DATA: Array<[string, string]> = [
  ['/a.webp', 'Professional Diving Experience — The Light House Diving Center Hurghada'],
  ['/about.webp', 'About The Light House Diving Center at Long Beach Resort Hurghada'],
  ['/aboutus.webp', 'Certified Diving Team & Instructors at Long Beach Resort Hurghada'],
  ['/b.webp', 'Red Sea Coral Reefs in Hurghada — The Light House Diving Center'],
  ['/c.webp', 'Sea & Safari Cruises in Hurghada Red Sea'],
  ['/cruises.webp', 'Daily Boat & Yacht Cruises from Long Beach Resort Hurghada'],
  ['/d.webp', 'Night Diving Adventure in Hurghada Red Sea'],
  ['/diving.webp', 'Scuba Diving in Hurghada at The Light House Diving Center'],
  ['/divingcourses.webp', 'PADI Scuba Diving Courses in Hurghada (PADI #7181)'],
  ['/e.webp', 'Snorkeling & Swimming Trips in Hurghada Red Sea'],
  ['/f.webp', 'Red Sea Wreck Diving Expeditions from Hurghada'],
  ['/safari.webp', 'Red Sea Sea Safari & Boat Trips in Hurghada'],
  ['/u.webp', 'Underwater Photography in Hurghada with The Light House'],
];

const VIDEO_DATA: Array<[string, string, string, string]> = [
  ['/videos/hero.mp4', '/diving.webp', 'Main Hero Video', 'Scuba diving and Red Sea boat excursions in Hurghada at The Light House Diving Center, Long Beach Resort.'],
  ['/videos/safari.mp4', '/safari.webp', 'Safari & Sea Trips', 'Full-day Red Sea boat trips, snorkeling, and marine excursions in Hurghada with The Light House Diving Center.'],
  ['/videos/bg.mp4', '/a.webp', 'Red Sea Background', 'Clear Red Sea waters and coral reefs off Hurghada and Sahl Hasheesh.'],
  ['/videos/aaa.mp4', '/b.webp', 'Pro Diving Adventures', 'Guided scuba diving sessions in Hurghada with certified PADI & CDWS instructors.'],
  ['/videos/aaaa.mp4', '/c.webp', 'Exclusive Underwater Shots', 'Underwater scenes from Red Sea dive sites around Hurghada.'],
  ['/videos/c.mp4', '/d.webp', 'Exploring Coral Reefs', 'Vibrant coral reefs and marine life in Hurghada with The Light House Diving Center.'],
  ['/videos/dd.mp4', '/cruises.webp', 'Boat & Yacht Trips', 'Daily diving and snorkeling boat trips departing from Hurghada.'],
  ['/videos/h.mp4', '/e.webp', 'Unforgettable Moments', 'Diving and snorkeling highlights in Hurghada at Long Beach Resort.'],
  ['/videos/i.mp4', '/about.webp', 'Diving Center Tour', 'The Light House Diving Center located inside Long Beach Resort, Sahl Hasheesh Road, Hurghada.'],
  ['/videos/kk.mp4', '/divingcourses.webp', 'Diving & Swimming Fun', 'PADI courses, beginner dives, and Red Sea water activities in Hurghada.'],
  ['/videos/p.mp4', '/aboutus.webp', 'Guest Memories', 'Divers and guests enjoying Red Sea trips in Hurghada with The Light House.'],
  ['/videos/pg.mp4', '/f.webp', 'Red Sea Views', 'Red Sea coastline and dive sites near Hurghada and Makadi Bay.'],
  ['/videos/q.mp4', '/u.webp', 'Exciting Adventure', 'Marine excursions and scuba diving experiences in Hurghada.'],
  ['/videos/v.mp4', '/diving.webp', 'Magical Underwater World', 'Underwater exploration in the Red Sea at Hurghada.'],
  ['/videos/z.mp4', '/cruises.webp', 'Cruise Finale', 'Return from a Red Sea boat trip in Hurghada with The Light House Diving Center.'],
];

const MEDIA_ITEMS: MediaItem[] = [
  ...PHOTO_DATA.map(([src, title]): MediaItem => ({ kind: 'photo', src, poster: src, title })),
  ...VIDEO_DATA.map(([src, poster, title, description]): MediaItem => ({
    kind: 'video',
    src,
    poster,
    title,
    description,
  })),
];

function pickText(entry: LocalizedText, lang: LocaleCode): string {
  return entry[lang] || entry.en;
}

function buildMediaGraph(lang: LocaleCode) {
  const pageUrl = `${SITE_URL}/${lang}/media`;
  const videoItems = MEDIA_ITEMS.filter((item) => item.kind === 'video');
  const photoItems = MEDIA_ITEMS.filter((item) => item.kind === 'photo');

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: `${pickText(UI_TEXT.heading, lang)} | The Light House Diving Center`,
        description: pickText(UI_TEXT.subheading, lang),
        inLanguage: lang,
        keywords: GEO_KEYWORDS,
        about: {
          '@type': 'SportsActivityLocation',
          '@id': `${SITE_URL}/#provider`,
          name: 'The Light House Diving Center',
          url: SITE_URL,
          sameAs: [
            MAPS_URL,
            'https://www.padi.com/dive-center/egypt/the-lighthouse-diving-center/',
            'https://www.cdws.travel/members/safari-boats/hurghada/thelighthouse/7181',
          ],
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Long Beach Resort, Sahl Hasheesh Road',
            addressLocality: 'Hurghada',
            addressRegion: 'Red Sea Governorate',
            addressCountry: 'EG',
          },
        },
        hasPart: photoItems.map((photo) => ({
          '@type': 'ImageObject',
          contentUrl: `${SITE_URL}${photo.src}`,
          name: photo.title,
          inLanguage: lang,
          creditText: 'The Light House Diving Center Hurghada',
        })),
      },
      {
        '@type': 'ItemList',
        '@id': `${pageUrl}#videos`,
        name: 'The Light House Diving Center Hurghada Videos',
        itemListElement: videoItems.map((video, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          item: {
            '@type': 'VideoObject',
            name: `${video.title} — The Light House Diving Center Hurghada`,
            description: `${video.description || video.title} Located at Long Beach Resort, Hurghada, Red Sea, Egypt.`,
            thumbnailUrl: [`${SITE_URL}${video.poster}`],
            contentUrl: `${SITE_URL}${video.src}`,
            uploadDate: '2026-12-01T00:00:00+02:00',
            inLanguage: lang,
            publisher: {
              '@type': 'SportsActivityLocation',
              '@id': `${SITE_URL}/#provider`,
              name: 'The Light House Diving Center',
              url: SITE_URL,
              sameAs: MAPS_URL,
            },
          },
        })),
      },
    ],
  };
}

export default function MediaPage() {
  const locale = useLocale();
  const lang: LocaleCode = SUPPORTED_LOCALES.includes(locale as LocaleCode)
    ? (locale as LocaleCode)
    : 'en';

  const [activeTab, setActiveTab] = useState<'photos' | 'videos'>('photos');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [playingVideoSrc, setPlayingVideoSrc] = useState<string | null>(null);
  const activeVideoRef = useRef<HTMLVideoElement | null>(null);
  const lightboxRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    if (activeTab !== 'videos') {
      setPlayingVideoSrc(null);
    }
  }, [activeTab]);

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;

    if (selectedImage) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedImage]);

  const visibleItems = MEDIA_ITEMS.filter((item) =>
    activeTab === 'photos' ? item.kind === 'photo' : item.kind === 'video'
  );

  const handleStartVideo = (src: string) => {
    if (activeVideoRef.current) {
      activeVideoRef.current.pause();
    }
    setPlayingVideoSrc(src);
  };

  return (
    <main className="min-h-screen bg-black text-white py-24 px-6" dir="ltr">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildMediaGraph(lang)) }}
      />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 mb-4 rounded-full bg-blue-600/20 border border-blue-500/40 text-blue-400 text-xs font-bold tracking-wider uppercase">
            {pickText(UI_TEXT.badge, lang)}
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
            {pickText(UI_TEXT.heading, lang)}
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto font-light">
            {pickText(UI_TEXT.subheading, lang)}
          </p>
        </div>

        <div className="flex justify-center gap-4 mb-16">
          {(['photos', 'videos'] as const).map((tab) => {
            const isSelected = activeTab === tab;
            const tabLabel =
              tab === 'photos'
                ? pickText(UI_TEXT.photosTab, lang)
                : pickText(UI_TEXT.videosTab, lang);

            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-8 py-3 rounded-2xl font-bold text-sm transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] border border-blue-500'
                    : 'bg-neutral-900 text-zinc-400 hover:text-white border border-neutral-800'
                }`}
              >
                {tabLabel}
              </button>
            );
          })}
        </div>

        <div
          className={
            activeTab === 'photos'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
              : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
          }
        >
          {visibleItems.map((item) => {
            if (item.kind === 'photo') {
              return (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setSelectedImage(item.src)}
                  aria-label={`${pickText(UI_TEXT.expandHint, lang)}: ${item.title}`}
                  className="group relative h-80 w-full rounded-3xl overflow-hidden bg-neutral-900 border border-neutral-800 cursor-pointer shadow-xl transition-all duration-500 hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(37,99,235,0.2)] text-left"
                >
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                  <div className="absolute inset-0 p-6 flex flex-col justify-end z-10">
                    <span className="text-white font-bold text-lg block translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      {item.title}
                    </span>
                    <span className="text-blue-400 text-xs font-mono mt-1 block opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      {pickText(UI_TEXT.expandHint, lang)}
                    </span>
                  </div>
                </button>
              );
            }

            const isPlaying = playingVideoSrc === item.src;

            return (
              <div
                key={item.src}
                className="bg-neutral-900/90 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col group hover:border-blue-500/50 transition duration-300"
              >
                <div className="relative w-full h-[240px] bg-black">
                  {isPlaying ? (
                    <video
                      ref={activeVideoRef}
                      src={item.src}
                      poster={item.poster}
                      controls
                      autoPlay
                      playsInline
                      preload="metadata"
                      onEnded={() => setPlayingVideoSrc(null)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleStartVideo(item.src)}
                      aria-label={`${pickText(UI_TEXT.playLabel, lang)}: ${item.title}`}
                      className="relative w-full h-full block text-left cursor-pointer group/play"
                    >
                      <Image
                        src={item.poster}
                        alt={`${item.title} — The Light House Diving Center Hurghada`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover/play:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/45 group-hover/play:bg-black/30 transition-colors flex items-center justify-center">
                        <span className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl shadow-[0_0_25px_rgba(37,99,235,0.6)] border border-white/25 transition-transform duration-300 group-hover/play:scale-110">
                          ▶
                        </span>
                      </div>
                    </button>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-white font-bold text-lg">{item.title}</h3>
                </div>
              </div>
            );
          })}
        </div>

        <dialog
          ref={lightboxRef}
          onClose={() => setSelectedImage(null)}
          onClick={(event) => {
            if (event.target === lightboxRef.current) {
              setSelectedImage(null);
            }
          }}
          aria-label={pickText(UI_TEXT.closePreviewLabel, lang)}
          className="m-auto max-w-5xl w-[95vw] h-[82vh] bg-black/95 text-white border border-white/15 rounded-3xl p-4 backdrop-blur-md open:flex open:items-center open:justify-center"
        >
          {selectedImage && (
            <div className="relative w-full h-full flex items-center justify-center">
              <Image
                src={selectedImage}
                alt="Expanded Preview — The Light House Diving Center Hurghada"
                fill
                className="object-contain rounded-2xl"
              />
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                aria-label={pickText(UI_TEXT.closePreviewLabel, lang)}
                className="absolute top-3 right-3 bg-white/10 hover:bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold transition border border-white/20 cursor-pointer"
              >
                ✕
              </button>
            </div>
          )}
        </dialog>
      </div>
    </main>
  );
}

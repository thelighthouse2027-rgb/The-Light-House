'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale } from 'next-intl';
import Image from 'next/image';

const SITE_URL = 'https://www.thelighthousee.com';
const MAPS_URL = 'https://maps.app.goo.gl/Tga72jbAFuDDgFJW7';

interface MediaPhoto {
  src: string;
  title: string;
}

interface MediaVideo {
  src: string;
  poster: string;
  title: string;
  description: string;
}

export default function MediaPage() {
  const locale = useLocale();
  const lang = (['en', 'de', 'fr', 'pl'].includes(locale) ? locale : 'en') as
    | 'en'
    | 'de'
    | 'fr'
    | 'pl';

  const [activeTab, setActiveTab] = useState<'photos' | 'videos'>('photos');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [playingVideoIndex, setPlayingVideoIndex] = useState<number | null>(null);
  const activeVideoRef = useRef<HTMLVideoElement | null>(null);

  const labels = {
    badge: {
      en: 'Media & Gallery Showcase',
      de: 'Medien & Galerie',
      fr: 'Médias & Galerie',
      pl: 'Multimedia i Galeria',
    },
    heading: {
      en: 'Explore Our Underwater World',
      de: 'Entdecken Sie unsere Unterwasserwelt',
      fr: 'Explorez notre monde sous-marin',
      pl: 'Odkryj nasz podwodny świat',
    },
    subheading: {
      en: 'Exclusive snapshots and videos from our diving trips, coral reefs, and Red Sea adventures in Hurghada with The Light House Diving Center.',
      de: 'Exklusive Aufnahmen und Videos von unseren Tauchausflügen, Korallenriffen und Abenteuern im Roten Meer in Hurghada mit The Light House Diving Center.',
      fr: 'Photos et vidéos de nos sorties plongée, récifs coralliens et aventures en mer Rouge à Hurghada avec The Light House Diving Center.',
      pl: 'Wyjątkowe ujęcia i filmy z naszych wyjazdów nurkowych, raf koralowych i przygód na Morzu Czerwonym w Hurghadzie z The Light House Diving Center.',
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
  };

  // قائمة الصور المتوفرة لديك
  const photos: MediaPhoto[] = [
    { src: '/a.webp', title: 'Professional Diving Experience' },
    { src: '/about.webp', title: 'About The Light House' },
    { src: '/aboutus.webp', title: 'Our Team & Expertise' },
    { src: '/b.webp', title: 'Stunning Coral Reefs' },
    { src: '/c.webp', title: 'Sea & Safari Cruises' },
    { src: '/cruises.webp', title: 'Yacht Cruises' },
    { src: '/d.webp', title: 'Night Diving Adventure' },
    { src: '/diving.webp', title: 'Exciting Diving World' },
    { src: '/divingcourses.webp', title: 'PADI Diving Courses' },
    { src: '/e.webp', title: 'Snorkeling & Swimming' },
    { src: '/f.webp', title: 'Wreck Diving' },
    { src: '/safari.webp', title: 'Safari Trips' },
    { src: '/u.webp', title: 'Underwater Photography' },
  ];

  // قائمة الفيديوهات الفعلية من مجلد videos/ مع غلاف وبيانات وصفية للـ SEO والـ GEO
  const videos: MediaVideo[] = [
    {
      src: '/videos/hero.mp4',
      poster: '/diving.webp',
      title: 'Main Hero Video',
      description: 'Scuba diving and Red Sea boat excursions in Hurghada at The Light House Diving Center.',
    },
    {
      src: '/videos/safari.mp4',
      poster: '/safari.webp',
      title: 'Safari & Sea Trips',
      description: 'Red Sea boat trips, snorkeling, and marine adventures in Hurghada.',
    },
    {
      src: '/videos/bg.mp4',
      poster: '/a.webp',
      title: 'Red Sea Background',
      description: 'Crystal clear waters and coral reefs in Hurghada, Red Sea, Egypt.',
    },
    {
      src: '/videos/aaa.mp4',
      poster: '/b.webp',
      title: 'Pro Diving Adventures',
      description: 'Guided scuba diving sessions in Hurghada with certified instructors.',
    },
    {
      src: '/videos/aaaa.mp4',
      poster: '/c.webp',
      title: 'Exclusive Underwater Shots',
      description: 'Underwater scenes from Red Sea dive sites off Hurghada.',
    },
    {
      src: '/videos/c.mp4',
      poster: '/d.webp',
      title: 'Exploring Coral Reefs',
      description: 'Vibrant coral reefs and marine life in Hurghada.',
    },
    {
      src: '/videos/dd.mp4',
      poster: '/cruises.webp',
      title: 'Boat & Yacht Trips',
      description: 'Daily boat and sea trips from Hurghada with The Light House Diving Center.',
    },
    {
      src: '/videos/h.mp4',
      poster: '/e.webp',
      title: 'Unforgettable Moments',
      description: 'Diving and snorkeling highlights in Hurghada.',
    },
    {
      src: '/videos/i.mp4',
      poster: '/about.webp',
      title: 'Diving Center Tour',
      description: 'The Light House Diving Center at Long Beach Resort, Hurghada.',
    },
    {
      src: '/videos/kk.mp4',
      poster: '/divingcourses.webp',
      title: 'Diving & Swimming Fun',
      description: 'PADI courses, training, and sea activities in Hurghada.',
    },
    {
      src: '/videos/p.mp4',
      poster: '/aboutus.webp',
      title: 'Guest Memories',
      description: 'Divers and guests enjoying Red Sea trips in Hurghada.',
    },
    {
      src: '/videos/pg.mp4',
      poster: '/f.webp',
      title: 'Red Sea Views',
      description: 'Red Sea coastline and dive spots near Hurghada.',
    },
    {
      src: '/videos/q.mp4',
      poster: '/u.webp',
      title: 'Exciting Adventure',
      description: 'Marine excursions and diving experiences in Hurghada.',
    },
    {
      src: '/videos/v.mp4',
      poster: '/diving.webp',
      title: 'Magical Underwater World',
      description: 'Underwater exploration in the Red Sea at Hurghada.',
    },
    {
      src: '/videos/z.mp4',
      poster: '/cruises.webp',
      title: 'Cruise Finale',
      description: 'Return from a full-day Red Sea trip in Hurghada.',
    },
  ];

  useEffect(() => {
    if (activeTab !== 'videos') {
      setPlayingVideoIndex(null);
    }
  }, [activeTab]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedImage(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const videoGalleryJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'The Light House Diving Center Video Gallery',
    itemListElement: videos.map((video, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'VideoObject',
        name: `${video.title} - The Light House Diving Center`,
        description: video.description,
        thumbnailUrl: [`${SITE_URL}${video.poster}`],
        contentUrl: `${SITE_URL}${video.src}`,
        uploadDate: '2026-12-01T00:00:00+02:00',
        publisher: {
          '@type': 'SportsActivityLocation',
          name: 'The Light House Diving Center',
          url: SITE_URL,
          sameAs: MAPS_URL,
        },
      },
    })),
  };

  return (
    <main className="min-h-screen bg-black text-white py-24 px-6" dir="ltr">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoGalleryJsonLd) }}
      />

      <div className="max-w-7xl mx-auto">
        {/* عنوان الصفحة */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 mb-4 rounded-full bg-blue-600/20 border border-blue-500/40 text-blue-400 text-xs font-bold tracking-wider uppercase">
            {labels.badge[lang]}
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
            {labels.heading[lang]}
          </h1>
          <p className="text-zinc-400 text-lg max-w-2xl mx-auto font-light">
            {labels.subheading[lang]}
          </p>
        </div>

        {/* أزرار التبديل بين الصور والفيديوهات */}
        <div className="flex justify-center gap-4 mb-16">
          <button
            type="button"
            onClick={() => setActiveTab('photos')}
            className={`px-8 py-3 rounded-2xl font-bold text-sm transition-all duration-300 cursor-pointer ${
              activeTab === 'photos'
                ? 'bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] border border-blue-500'
                : 'bg-neutral-900 text-zinc-400 hover:text-white border border-neutral-800'
            }`}
          >
            {labels.photosTab[lang]}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('videos')}
            className={`px-8 py-3 rounded-2xl font-bold text-sm transition-all duration-300 cursor-pointer ${
              activeTab === 'videos'
                ? 'bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] border border-blue-500'
                : 'bg-neutral-900 text-zinc-400 hover:text-white border border-neutral-800'
            }`}
          >
            {labels.videosTab[lang]}
          </button>
        </div>

        {/* عرض الصور */}
        {activeTab === 'photos' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {photos.map((photo, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedImage(photo.src)}
                className="group relative h-80 rounded-3xl overflow-hidden bg-neutral-900 border border-neutral-800 cursor-pointer shadow-xl transition-all duration-500 hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(37,99,235,0.2)]"
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                <div className="absolute inset-0 p-6 flex flex-col justify-end z-10">
                  <h3 className="text-white font-bold text-lg translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    {photo.title}
                  </h3>
                  <span className="text-blue-400 text-xs font-mono mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {labels.expandHint[lang]}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* عرض الفيديوهات من مجلد videos عند الطلب فقط لتفادي التهنيج */}
        {activeTab === 'videos' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video, idx) => {
              const isPlaying = playingVideoIndex === idx;

              return (
                <div
                  key={idx}
                  className="bg-neutral-900/90 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col group hover:border-blue-500/50 transition duration-300"
                >
                  <div className="relative w-full h-[240px] bg-black">
                    {isPlaying ? (
                      <video
                        ref={activeVideoRef}
                        src={video.src}
                        poster={video.poster}
                        controls
                        autoPlay
                        playsInline
                        preload="metadata"
                        onEnded={() => setPlayingVideoIndex(null)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          if (activeVideoRef.current) {
                            activeVideoRef.current.pause();
                          }
                          setPlayingVideoIndex(idx);
                        }}
                        aria-label={`${labels.playLabel[lang]}: ${video.title}`}
                        className="relative w-full h-full block text-left cursor-pointer group/play"
                      >
                        <Image
                          src={video.poster}
                          alt={video.title}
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
                    <h3 className="text-white font-bold text-lg">{video.title}</h3>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* نافذة عرض الصورة مكبرة (Lightbox) */}
        {selectedImage && (
          <div
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
          >
            <div className="relative w-full max-w-5xl h-[80vh] flex items-center justify-center">
              <Image
                src={selectedImage}
                alt="Expanded Preview"
                fill
                className="object-contain rounded-2xl"
              />
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 bg-white/10 hover:bg-blue-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold transition border border-white/20 cursor-pointer"
              >
                ✕
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

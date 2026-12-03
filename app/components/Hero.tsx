'use client';
import { useTranslations, useLocale } from 'next-intl';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';

export default function Hero() {
  const t = useTranslations('HomePage');
  const locale = useLocale();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkIsDesktop = () => {
      setIsDesktop(window.innerWidth >= 768);
    };

    checkIsDesktop();
    window.addEventListener('resize', checkIsDesktop);
    return () => window.removeEventListener('resize', checkIsDesktop);
  }, []);

  return (
    <section className="relative h-[85vh] w-full flex items-center justify-center text-center overflow-hidden rounded-3xl border border-zinc-800/80 shadow-[0_25px_60px_rgba(0,0,0,0.9)] bg-black">
      
      {/* صورة أساسية فائقة السرعة */}
      <div className={`absolute inset-0 w-full h-full z-0 ${isDesktop ? 'md:hidden' : 'block'}`}>
        <Image
          src="/diving.webp"
          alt="The Light House Diving Center Hurghada"
          title="The Light House Diving Center Hurghada"
          fill
          priority
          fetchPriority="high"
          quality={75}
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* الفيديو للشاشات الكبيرة فقط */}
      {isDesktop && (
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          poster="/diving.webp"
          className="absolute inset-0 w-full h-full object-cover z-0 hidden md:block"
        >
          <source src="/videos/hero.webm" type="video/webm" />
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
      )}

      <div className="absolute inset-0 bg-black/70 z-10 pointer-events-none"></div>

      <div className="absolute z-20 flex flex-col items-center gap-6 px-4 max-w-4xl mx-auto mt-10">
        
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900/80 border border-cyan-500/40 text-cyan-400 text-xs font-bold uppercase tracking-widest backdrop-blur-md shadow-[0_0_15px_rgba(6,182,212,0.2)]">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
          The Light House Experience
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight">
          {t('title')}
        </h1>

        <p className="text-lg md:text-2xl text-zinc-100 max-w-2xl font-light leading-relaxed">
          {t('subtitle')}
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 mt-6">
          <Link 
            href={`/${locale}/search`}
            title="Plan & Pay"
            aria-label="Plan & Pay"
            className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-extrabold rounded-2xl transition-all duration-300 shadow-[0_0_25px_rgba(6,182,212,0.4)] hover:shadow-[0_0_40px_rgba(6,182,212,0.7)] hover:-translate-y-1 active:translate-y-0 border border-cyan-400/50 cursor-pointer inline-flex items-center justify-center gap-2"
          >
            <span>Plan & Pay</span>
          </Link>
          
          <Link 
            href={`/${locale}/contact`}
            title="Contact Us"
            aria-label="Contact Us"
            className="w-full sm:w-auto px-10 py-4 bg-zinc-900/80 hover:bg-zinc-800 text-white font-bold rounded-2xl transition-all duration-300 border border-zinc-700 hover:border-zinc-500 backdrop-blur-md cursor-pointer inline-flex items-center justify-center"
          >
            Contact Us
          </Link>
        </div>

      </div>

    </section>
  );
}

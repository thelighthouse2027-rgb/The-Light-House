'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useLocale } from 'next-intl';
import { FaHome, FaCompass, FaEnvelope, FaWhatsapp } from 'react-icons/fa';

const WHATSAPP_URL =
  'https://api.whatsapp.com/send/?phone=201036930803&text&type=phone_number&app_absent=0';

const BASE_BTN =
  'flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm transition-all duration-300';

const PRIMARY_BTN = `${BASE_BTN} bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)]`;

const SECONDARY_BTN = `${BASE_BTN} bg-zinc-900/80 border border-blue-600/30 hover:border-blue-500 text-zinc-200 hover:text-white font-semibold shadow-[0_0_15px_rgba(37,99,235,0.1)]`;

const GLOW_A =
  'absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none';

const GLOW_B =
  'absolute bottom-10 right-10 w-80 h-80 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none';

export default function NotFound() {
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const navActions = [
    {
      href: `/${locale}`,
      label: isRtl ? 'الرئيسية' : 'Home Page',
      icon: <FaHome className="text-base" />,
      className: PRIMARY_BTN,
    },
    {
      href: `/${locale}/services`,
      label: isRtl ? 'استكشف الخدمات' : 'Explore Services',
      icon: <FaCompass className="text-blue-400 text-base" />,
      className: SECONDARY_BTN,
    },
    {
      href: `/${locale}/contact`,
      label: isRtl ? 'اتصل بنا' : 'Contact Us',
      icon: <FaEnvelope className="text-blue-400 text-base" />,
      className: SECONDARY_BTN,
    },
  ];

  return (
    <main
      className="w-full min-h-screen bg-black text-white flex flex-col items-center justify-center relative overflow-hidden px-6 py-24"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className={GLOW_A} />
      <div className={GLOW_B} />

      <div className="max-w-xl mx-auto text-center relative z-10 space-y-8">
        <div className="flex justify-center">
          <div className="relative w-24 h-24 drop-shadow-[0_0_20px_rgba(0,149,255,0.7)]">
            <Image
              src="/logoo.webp"
              alt="The Light House Diving Center Hurghada Logo"
              fill
              sizes="96px"
              className="object-contain"
              priority
            />
          </div>
        </div>

        <div className="space-y-3">
          <span className="text-blue-500 font-mono text-sm tracking-widest uppercase bg-blue-950/40 border border-blue-600/30 px-3 py-1 rounded-full">
            404 Error
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            {isRtl ? 'عذراً، الصفحة غير موجودة' : 'Oops! Page Not Found'}
          </h1>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed max-w-md mx-auto">
            {isRtl
              ? 'يبدو أن الرابط الذي قمت بزيارته في موقع مركز ذا لايت هاوس للغوص بالغردقة قد تم حذفه أو تغير مساره.'
              : 'The page you are looking for at The Light House Diving Center Hurghada may have been moved or is temporarily unavailable.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          {navActions.map((item) => (
            <Link key={item.href} href={item.href} className={item.className}>
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
        </div>

        <div className="pt-6 border-t border-blue-600/20 flex items-center justify-center gap-2 text-xs text-zinc-400">
          <span>{isRtl ? 'تحتاج مساعدة فورية؟' : 'Need instant help?'}</span>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 hover:underline font-semibold inline-flex items-center gap-1"
          >
            <FaWhatsapp className="text-sm" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </div>
    </main>
  );
}

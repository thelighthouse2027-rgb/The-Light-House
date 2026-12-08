import '@/app/globals.css';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import Header from '@/app/components/Header';
import Footer from '@/app/components/Footer';
import AIChatWidget from '@/app/components/AIChatWidget';
import Script from 'next/script';
import type { Metadata } from 'next';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

const DOMAIN = 'https://www.thelighthousee.com';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return {
    metadataBase: new URL(DOMAIN),
    title: {
      default: 'The Light House Hurghada | Diving & Safari Center Red Sea',
      template: '%s | The Light House Diving Center Hurghada',
    },
    description:
      'Official PADI & CDWS (#7181) certified diving center at Long Beach Resort, Sahl Hasheesh Road, Hurghada. Book scuba diving courses, daily boat dives, snorkeling, and Red Sea safaris.',
    keywords: [
      'The Light House Diving Center',
      'The Light House Hurghada',
      'The Lighthouse Diving Center Hurghada',
      'Diving Center Hurghada',
      'PADI Diving Hurghada',
      'Long Beach Resort Hurghada Diving',
      'Sahl Hasheesh Diving Center',
      'Red Sea Diving & Safari Hurghada',
    ],
    verification: {
      google: 'uTh7j9DgOVKNqb3Iv--B4MSk3gY9u_G5XlSTZ-ArhhU',
    },
    alternates: {
      canonical: `${DOMAIN}/${locale}`,
      languages: {
        en: `${DOMAIN}/en`,
        de: `${DOMAIN}/de`,
        fr: `${DOMAIN}/fr`,
        pl: `${DOMAIN}/pl`,
        'x-default': `${DOMAIN}/en`,
      },
    },
    openGraph: {
      title: 'The Light House Hurghada | Diving & Safari Center Red Sea',
      description:
        'Explore and book your PADI diving courses, daily boat dives, snorkeling, and safari adventures with The Light House Diving Center at Long Beach Resort, Hurghada.',
      url: `${DOMAIN}/${locale}`,
      siteName: 'The Light House Diving Center Hurghada',
      images: [
        {
          url: `${DOMAIN}/images/hero-bg.jpg`,
          width: 1200,
          height: 630,
          alt: 'The Light House Diving Center Hurghada - Long Beach Resort',
        },
      ],
      locale,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'The Light House Hurghada | Diving & Safari Center',
      description:
        'PADI & CDWS (#7181) certified diving center at Long Beach Resort, Sahl Hasheesh Road, Hurghada.',
      images: [`${DOMAIN}/images/hero-bg.jpg`],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const messages = await getMessages();

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <body className="bg-black text-white antialiased min-h-screen relative selection:bg-red-600 selection:text-white overflow-x-hidden">
        <Script
          id="google-tag-manager"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
              new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
              j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
              'https://www.googletagmanager.com/gtag/js?id='+i+dl;f.parentNode.insertBefore(j,f);
              })(window,document,'script','dataLayer','GTM-T9ZSGSH4');
            `,
          }}
        />

        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-T9ZSGSH4"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>

        <NextIntlClientProvider messages={messages} locale={locale}>
          <div className="fixed top-0 left-0 w-full h-full z-[-1] overflow-hidden pointer-events-none bg-black">
            <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-red-950/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-zinc-900/30 rounded-full blur-[120px]" />
          </div>

          <Header locale={locale} />

          <div className="relative z-10 w-full pt-20 min-h-screen">{children}</div>

          <Footer />

          <AIChatWidget />
        </NextIntlClientProvider>

        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}

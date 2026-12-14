import createNextIntlPlugin from 'next-intl/plugin';
import type { NextConfig } from 'next';

const withNextIntl = createNextIntlPlugin('./i18n.ts');

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  trailingSlash: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [25, 50, 75, 80, 90, 100],
    minimumCacheTTL: 2678400, // 31 days
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(self)',
          },
        ],
      },
      {
        source: '/:locale(en|de|fr|pl)/:path*',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
          },
        ],
      },
      {
        source: '/:all*(svg|jpg|jpeg|png|webp|avif|gif|ico|woff2)',
        locale: false,
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/llms.txt',
        locale: false,
        headers: [
          {
            key: 'Content-Type',
            value: 'text/plain; charset=utf-8',
          },
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=3600',
          },
          {
            key: 'X-Robots-Tag',
            value: 'index, follow',
          },
        ],
      },
      {
        source: '/(sitemap.xml|robots.txt)',
        locale: false,
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, stale-while-revalidate=600',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // 1. معالجة أي رابط مكسور به علامة $ وتوجيهه مباشرة للإنجليزية
      {
        source: '/\\$/:path*',
        destination: '/en/:path*',
        permanent: true,
      },

      // 2. معالجة المسارات المكسورة التي تبدأ بـ privacy أو terms بدون لغة
      {
        source: '/privacy/services/:slug*',
        destination: '/en/services',
        permanent: true,
      },
      {
        source: '/privacy/search',
        destination: '/en/services',
        permanent: true,
      },
      {
        source: '/:locale(en|de|fr|pl)/privacy/services/:slug*',
        destination: '/:locale/services',
        permanent: true,
      },

      // 3. توجيه روابط السنوركلنج والجزر والرحلات البحرية القديمة إلى boat-trips
      {
        source: '/:locale(en|de|fr|pl)/:slug(coral-reefs|snorkeling|hurghada-giftun-islands|vip-dolphin)',
        destination: '/:locale/services/boat-trips',
        permanent: true,
      },
      {
        source: '/:locale(en|de|fr|pl)/features/:slug(coral-reefs|snorkeling|hurghada-giftun-islands|vip-dolphin)',
        destination: '/:locale/services/boat-trips',
        permanent: true,
      },

      // 4. توجيه روابط التخصصات القديمة إلى specialties
      {
        source: '/:locale(en|de|fr|pl)/:slug(underwater-photography|night-diving|wreck-diving|underwater-navigator-specialty|peak-performance-buoyancy-specialty)',
        destination: '/:locale/services/specialties',
        permanent: true,
      },
      {
        source: '/:locale(en|de|fr|pl)/features/:slug(underwater-photography|night-diving|wreck-diving|underwater-navigator-specialty|peak-performance-buoyancy-specialty)',
        destination: '/:locale/services/specialties',
        permanent: true,
      },

      // 5. توجيه روابط الكورسات القديمة إلى diving-courses
      {
        source: '/:locale(en|de|fr|pl)/:slug(padi-open-water-referral)',
        destination: '/:locale/services/diving-courses',
        permanent: true,
      },
      {
        source: '/:locale(en|de|fr|pl)/features/:slug(padi-open-water-referral)',
        destination: '/:locale/services/diving-courses',
        permanent: true,
      },

      // 6. توجيه روابط الغطس اليومي والتجارب القديمة إلى daily-diving
      {
        source: '/:locale(en|de|fr|pl)/:slug(5-days-diving-10-dives|diving-experience)',
        destination: '/:locale/services/daily-diving',
        permanent: true,
      },
      {
        source: '/:locale(en|de|fr|pl)/features/:slug(5-days-diving-10-dives|diving-experience)',
        destination: '/:locale/services/daily-diving',
        permanent: true,
      },

      // 7. أي رابط features قديم آخر يتوجه لصفحة الخدمات الرئيسية
      {
        source: '/:locale(en|de|fr|pl)/features/:path+',
        destination: '/:locale/services',
        permanent: true,
      },
      {
        source: '/features/:path+',
        destination: '/en/services',
        permanent: true,
      },

      // 8. تحويل الأنشطة غير المتاحة (مثل quad-or-buggy-tour) لصفحة الخدمات
      {
        source: '/:locale(en|de|fr|pl)/:slug(quad-or-buggy-tour)',
        destination: '/:locale/services',
        permanent: true,
      },
      {
        source: '/:locale(en|de|fr|pl)/services/:slug(quad-or-buggy-tour)',
        destination: '/:locale/services',
        permanent: true,
      },

      // 9. توجيه روابط safari و search تحت services إلى boat-trips
      {
        source: '/:locale(en|de|fr|pl)/services/:slug(safari|search)',
        destination: '/:locale/services/boat-trips',
        permanent: true,
      },

      // 10. تصحيح الصفحات الثابتة لو طُلبت خطأ تحت services
      {
        source: '/:locale(en|de|fr|pl)/services/:page(about|contact|media|search|privacy|terms|faq)',
        destination: '/:locale/:page',
        permanent: false,
      },

      // 11. تحويل أي مسار services بدون لغة إلى مسار اللغة الإنجليزية
      {
        source: '/services/:path*',
        destination: '/en/services/:path*',
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig as any);

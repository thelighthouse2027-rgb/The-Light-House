import createNextIntlPlugin from 'next-intl/plugin';
import type { NextConfig } from 'next';

const withNextIntl = createNextIntlPlugin('./i18n.ts');

const nextConfig: NextConfig = {
  images: {
    qualities: [25, 50, 75, 80, 90, 100],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',
      },
    ],
  },
  async redirects() {
    return [
      // 1. معالجة أي رابط مكسور به علامة $ وتوجيهه مباشرة للإنجليزية
      {
        source: '/\\$/:path*',
        destination: '/en/:path*',
        permanent: true,
      },

      // 2. تحويل أي رابط قديم يخص features لصفحة الخدمات الرئيسية
      {
        source: '/:locale(en|de|fr|pl)/features/:slug*',
        destination: '/:locale/services',
        permanent: true,
      },
      {
        source: '/features/:slug*',
        destination: '/en/services',
        permanent: true,
      },

      // 3. تحويل روابط الخدمات المحذوفة التي تمسك بها جوجل لصفحة الخدمات
      {
        source: '/:locale(en|de|fr|pl)/:slug(coral-reefs|underwater-photography|night-diving|diving-experience|wreck-diving|snorkeling|hurghada-giftun-islands|vip-dolphin|5-days-diving-10-dives|padi-open-water-referral|underwater-navigator-specialty|peak-performance-buoyancy-specialty)',
        destination: '/:locale/services',
        permanent: true,
      },

      // 4. تصحيح الصفحات الثابتة لو طُلبت خطأ تحت services
      {
        source: '/:locale(en|de|fr|pl)/services/:page(about|contact|media|search|privacy|terms|faq)',
        destination: '/:locale/:page',
        permanent: false,
      },

      // 5. تحويل أي رابط خدمة مباشر قديم إلى مساره الحالي تحت services
      {
        source:
          '/:locale(en|de|fr|pl)/:slug((?!services$|about$|contact$|media$|search$|privacy$|terms$|faq$|studio$|api$|_next$|favicon\\.ico$|robots\\.txt$|sitemap\\.xml$)[^/]+)',
        destination: '/:locale/services/:slug',
        permanent: true,
      },

      // 6. تحويل أي مسار services بدون لغة إلى مسار اللغة الإنجليزية
      {
        source: '/services/:path*',
        destination: '/en/services/:path*',
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig as any);

import { MetadataRoute } from 'next'
import { client } from '@/sanity/lib/client'

const languages = ['en', 'de', 'fr', 'pl']
const baseUrl = 'https://www.thelighthousee.com'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const sitemapEntries: MetadataRoute.Sitemap = []

  // 1. الصفحات الأساسية الثابتة فقط (الشغالة بنسبة 100% بدون أي روابط محذوفة)
  const staticRoutes = [
    { path: '', changeFreq: 'daily' as const, priority: 1.0 },
    { path: '/services', changeFreq: 'daily' as const, priority: 0.9 },
    { path: '/about', changeFreq: 'weekly' as const, priority: 0.8 },
    { path: '/contact', changeFreq: 'weekly' as const, priority: 0.8 },
    { path: '/media', changeFreq: 'weekly' as const, priority: 0.7 },
    { path: '/privacy', changeFreq: 'monthly' as const, priority: 0.5 },
    { path: '/terms', changeFreq: 'monthly' as const, priority: 0.5 },
  ]

  // بناء روابط اللغات للصفحات الثابتة
  staticRoutes.forEach((route) => {
    languages.forEach((lang) => {
      sitemapEntries.push({
        url: `${baseUrl}/${lang}${route.path}`,
        lastModified: new Date(),
        changeFrequency: route.changeFreq,
        priority: route.priority,
        alternates: {
          languages: Object.fromEntries(
            languages.map((l) => [l, `${baseUrl}/${l}${route.path}`])
          ),
        },
      })
    })
  })

  // 2. جلب صفحات الخدمات والرحلات النشطة فقط من Sanity
  try {
    const sanityPages = await client.fetch(`
      *[_type == "flexiblePage" && defined(slug.current) && isActive != false] {
        "slug": slug.current,
        _updatedAt
      }
    `)

    sanityPages.forEach((page: { slug: string; _updatedAt: string }) => {
      const rawSlug = page.slug?.trim()
      // حماية صارمة: منع الروابط الفارغة أو التي تبدأ برموز خطأ مثل $ أو /
      if (!rawSlug || rawSlug === '/' || rawSlug === '$') return

      const cleanSlug = rawSlug.replace(/^\/+/, '').replace(/^\$+/, '')
      const servicePath = `/services/${cleanSlug}`

      languages.forEach((lang) => {
        sitemapEntries.push({
          url: `${baseUrl}/${lang}${servicePath}`,
          lastModified: page._updatedAt ? new Date(page._updatedAt) : new Date(),
          changeFrequency: 'weekly',
          priority: 0.85,
          alternates: {
            languages: Object.fromEntries(
              languages.map((l) => [l, `${baseUrl}/${l}${servicePath}`])
            ),
          },
        })
      })
    })
  } catch (error) {
    console.error('Error fetching Sanity pages for sitemap:', error)
  }

  return sitemapEntries
}

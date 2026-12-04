import { client } from '@/sanity/lib/client';
import PlanAndPayClient, { SanityTrip } from './PlanAndPayClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface RawSanityPage {
  slug?: string;
  title?: Record<string, string> | string;
  desc?: string;
  price?: number | string | null;
  img?: string;
  category?: string;
}

function normalizePrice(val: number | string | null | undefined): number {
  if (typeof val === 'number' && Number.isFinite(val)) return val;
  if (typeof val === 'string') {
    const cleaned = Number(val.replace(/[^0-9.]/g, ''));
    return Number.isFinite(cleaned) ? cleaned : 0;
  }
  return 0;
}

export default async function PlanAndPayPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const currentLang = ['en', 'de', 'fr', 'pl'].includes(locale) ? locale : 'en';

  const ALL_TRIPS_QUERY = `
    *[_type == "flexiblePage" && defined(slug.current) && isActive != false] | order(pageCategory asc, _createdAt asc) {
      "slug": slug.current,
      "title": pageTitle,
      "category": coalesce(pageCategory, "other"),
      "desc": coalesce(
        pt::text(shortDescription[$currentLang]),
        pt::text(shortDescription.en),
        seo.metaDescription[$currentLang],
        seo.metaDescription.en,
        ""
      ),
      "price": coalesce(
        basePriceEur,
        sections[_type == "gridCardsSection"][0].cards[0].servicePrice,
        0
      ),
      "img": coalesce(
        mainCoverImage.asset->url,
        sections[_type == "heroSection"][0].bgImage.asset->url,
        sections[_type == "splitSection"][0].image.asset->url,
        "/diving.webp"
      )
    }
  `;

  let rawPages: RawSanityPage[] = [];
  try {
    rawPages = await client.fetch(
      ALL_TRIPS_QUERY,
      { currentLang },
      { cache: 'no-store', next: { revalidate: 0 } }
    );
  } catch (err) {
    console.error('Error fetching trips from Sanity for Plan & Pay:', err);
  }

  const trips: SanityTrip[] = (rawPages || [])
    .map((p) => {
      const title =
        p.title && typeof p.title === 'object'
          ? p.title[currentLang] || p.title.en || 'Untitled'
          : p.title || 'Untitled';
      return {
        slug: p.slug || '',
        title,
        desc: p.desc || '',
        price: normalizePrice(p.price),
        img: p.img || '/diving.webp',
        category: p.category || 'other',
      };
    })
    .filter((tr) => tr.slug && tr.price > 0);

  return <PlanAndPayClient trips={trips} locale={currentLang} />;
}

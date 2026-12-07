import { client } from '@/sanity/lib/client';
import PlanAndPayClient, { SanityTrip } from './PlanAndPayClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

interface RawCard {
  title?: Record<string, string> | string;
  desc?: string;
  price?: number | string | null;
  priceText?: string;
  slug?: string;
  img?: string;
}

interface RawSanityPage {
  slug?: string;
  title?: Record<string, string> | string;
  desc?: string;
  price?: number | string | null;
  img?: string;
  category?: string;
  cards?: RawCard[];
}

function normalizePrice(val: number | string | null | undefined): number {
  if (typeof val === 'number' && Number.isFinite(val)) return val;
  if (typeof val === 'string') {
    const match = val.match(/[0-9]+(\.[0-9]+)?/);
    if (match) return Number(match[0]);
  }
  return 0;
}

function pickLang(val: Record<string, string> | string | undefined, lang: string): string {
  if (!val) return '';
  if (typeof val === 'object') return val[lang] || val.en || Object.values(val)[0] || '';
  return val;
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
        sections[_type == "bookingFormSection"][0].defaultAdultPrice,
        sections[_type == "gridCardsSection"][0].cards[0].servicePrice,
        sections[_type == "gridCardsSection"][0].cards[0].priceText,
        0
      ),
      "img": coalesce(
        mainCoverImage.asset->url,
        sections[_type == "heroSection"][0].bgImage.asset->url,
        sections[_type == "splitSection"][0].image.asset->url,
        sections[_type == "gridCardsSection"][0].cards[0].cardImage.asset->url,
        "/diving.webp"
      ),
      "cards": sections[_type == "gridCardsSection"][].cards[] {
        "title": cardTitle,
        "desc": coalesce(pt::text(cardDesc[$currentLang]), pt::text(cardDesc.en), ""),
        "price": coalesce(servicePrice, priceText, 0),
        "slug": serviceSlug,
        "img": cardImage.asset->url
      }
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

  const trips: SanityTrip[] = [];
  const seen = new Set<string>();

  for (const p of rawPages || []) {
    const pageSlug = p.slug || '';
    const pageTitle = pickLang(p.title, currentLang) || 'Untitled';
    const pagePrice = normalizePrice(p.price);

    if (pageSlug && pagePrice > 0 && !seen.has(pageSlug)) {
      seen.add(pageSlug);
      trips.push({
        slug: pageSlug,
        title: pageTitle,
        desc: p.desc || '',
        price: pagePrice,
        img: p.img || '/diving.webp',
        category: p.category || 'other',
      });
    }

    for (const c of p.cards || []) {
      const cTitle = pickLang(c.title, currentLang);
      const cPrice = normalizePrice(c.price);
      const cSlug = c.slug || pageSlug;
      const key = `${cSlug}::${cTitle}`;
      if (cTitle && cPrice > 0 && !seen.has(key) && !seen.has(c.slug || '')) {
        seen.add(key);
        trips.push({
          slug: cSlug,
          title: cTitle,
          desc: c.desc || p.desc || '',
          price: cPrice,
          img: c.img || p.img || '/diving.webp',
          category: p.category || 'other',
        });
      }
    }
  }

  return <PlanAndPayClient trips={trips} locale={currentLang} />;
}

import { getTranslations, getLocale } from 'next-intl/server';
import { client } from '@/sanity/lib/client';

interface ReviewItem {
  _id?: string;
  authorName?: string | Record<string, string>;
  reviewText?: string | Record<string, string>;
  timeAgo?: string | Record<string, string>;
  rating?: number;
  googleLink?: string;
  avatarUrl?: string;
}

const REVIEWS_QUERY = `
  *[_type == "review"] | order(_createdAt desc){
    _id,
    authorName,
    reviewText,
    timeAgo,
    rating,
    googleLink,
    "avatarUrl": avatar.asset->url
  }
`;

const GOOGLE_REVIEWS_FALLBACK_URL = 'https://g.page/r/Ce5BwiKcBEpPEBM/review';
const RATING_VALUE = 4.9;
const REVIEW_COUNT = 182;

export const revalidate = 0;

function resolveLocalizedField(
  field: string | Record<string, string> | undefined,
  locale: string,
  fallback: string
): string {
  if (!field) return fallback;
  if (typeof field === 'string') return field;
  return field[locale] || field.en || field.ar || Object.values(field)[0] || fallback;
}

function renderStars(count?: number): string {
  const safeCount = Math.min(5, Math.max(1, Math.round(count ?? 5)));
  return '★'.repeat(safeCount);
}

export default async function GoogleReviews() {
  const t = await getTranslations('GoogleReviews');
  const locale = await getLocale();
  const isRtl = locale === 'ar';

  let reviews: ReviewItem[] = [];
  try {
    reviews = await client.fetch<ReviewItem[]>(REVIEWS_QUERY);
  } catch (err) {
    console.error('Error fetching reviews from Sanity:', err);
  }

  const tickerItems =
    reviews.length > 0
      ? [...reviews, ...reviews, ...reviews, ...reviews]
      : [];

  const structuredReviews = reviews.slice(0, 10).map((item) => {
    const author = resolveLocalizedField(
      item.authorName,
      locale,
      isRtl ? 'زائر موثق' : 'Verified Guest'
    );
    const body = resolveLocalizedField(item.reviewText, locale, '');
    const score = Math.min(5, Math.max(1, Math.round(item.rating ?? 5)));

    return {
      '@type': 'Review',
      author: {
        '@type': 'Person',
        name: author,
      },
      reviewRating: {
        '@type': 'Rating',
        ratingValue: score,
        bestRating: 5,
        worstRating: 1,
      },
      ...(body ? { reviewBody: body } : {}),
    };
  });

  const aggregateSchema = {
    '@context': 'https://schema.org',
    '@type': 'SportsActivityLocation',
    name: 'The Light House Diving Center',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Long Beach Resort, Sahl Hasheesh Road',
      addressLocality: 'Hurghada',
      addressRegion: 'Red Sea Governorate',
      addressCountry: 'EG',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: RATING_VALUE,
      reviewCount: REVIEW_COUNT,
      bestRating: 5,
      worstRating: 1,
    },
    ...(structuredReviews.length > 0 ? { review: structuredReviews } : {}),
  };

  return (
    <section
      aria-labelledby="google-reviews-heading"
      className="py-24 w-full overflow-hidden bg-black relative border-t border-white/10"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="text-center mb-16 px-6 max-w-7xl mx-auto relative z-10">
        <span className="inline-block px-4 py-1.5 mb-4 rounded-full bg-blue-600/20 border border-blue-500/40 text-blue-400 text-xs font-bold tracking-wider uppercase">
          {t('tag')}
        </span>

        <h2
          id="google-reviews-heading"
          className="text-3xl md:text-5xl font-extrabold text-white mb-4 tracking-tight"
        >
          {t('title')}
        </h2>

        <p className="text-zinc-300 text-sm md:text-base max-w-2xl mx-auto mb-8">
          {isRtl
            ? 'آراء وتجارب الغواصين والزوار في مركز ذا لايت هاوس للغوص داخل لونج بيتش ريزورت، الغردقة.'
            : 'Verified diver and guest experiences with The Light House Diving Center at Long Beach Resort, Hurghada.'}
        </p>

        <a
          href={GOOGLE_REVIEWS_FALLBACK_URL}
          target="_blank"
          rel="noopener noreferrer"
          title={
            isRtl
              ? 'تقييمات جوجل لمركز ذا لايت هاوس للغوص بالغردقة'
              : 'Google Reviews for The Light House Diving Center Hurghada'
          }
          className="inline-flex flex-wrap items-center justify-center gap-3 px-6 py-3.5 rounded-2xl bg-zinc-900/90 border border-blue-500/30 hover:border-blue-400 shadow-xl transition-all duration-300"
        >
          <span className="text-2xl font-black text-white">{RATING_VALUE}</span>
          <span className="text-amber-400 tracking-wider text-base" aria-hidden="true">
            ★★★★★
          </span>
          <span className="text-zinc-200 text-sm font-medium">{t('reviewsCount')}</span>
          <span className="text-blue-400 text-xs font-semibold">↗</span>
        </a>
      </div>

      <div className="relative w-full overflow-hidden flex py-4 z-10">
        {tickerItems.length > 0 ? (
          <div
            className={`flex gap-7 items-stretch shrink-0 ${
              isRtl ? 'review-ticker-ar' : 'review-ticker-ltr'
            }`}
            style={{
              width: 'max-content',
              animation: isRtl
                ? 'tickerAr 45s linear infinite'
                : 'tickerLtr 45s linear infinite',
            }}
          >
            {tickerItems.map((review, idx) => {
              const authorName = resolveLocalizedField(
                review.authorName,
                locale,
                isRtl ? 'زائر' : 'Guest'
              );
              const reviewText = resolveLocalizedField(review.reviewText, locale, '');
              const timeAgo = resolveLocalizedField(review.timeAgo, locale, '');
              const starsDisplay = renderStars(review.rating);
              const cardLink = review.googleLink || GOOGLE_REVIEWS_FALLBACK_URL;
              const uniqueKey = `${review._id || authorName}-${idx}`;

              return (
                <article
                  key={uniqueKey}
                  className="bg-zinc-950/90 backdrop-blur-xl border border-white/10 hover:border-blue-500/50 p-7 md:p-8 rounded-3xl shadow-2xl flex flex-col justify-between relative group transition-all duration-300 w-[340px] sm:w-[390px] md:w-[420px] shrink-0"
                >
                  <div
                    className="absolute top-6 end-6 text-blue-950/80 group-hover:text-blue-900/50 transition-colors duration-300 pointer-events-none"
                    aria-hidden="true"
                  >
                    <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
                    </svg>
                  </div>

                  <div>
                    <div className="flex items-center gap-4 mb-5 relative z-10">
                      {review.avatarUrl ? (
                        <img
                          src={review.avatarUrl}
                          alt={`${authorName} — The Light House Diving Center Hurghada`}
                          className="w-12 h-12 rounded-full object-cover border border-white/15 shrink-0"
                        />
                      ) : (
                        <div
                          className="w-12 h-12 rounded-full bg-blue-950/80 border border-blue-500/30 flex items-center justify-center text-blue-300 font-bold text-lg shrink-0"
                          aria-hidden="true"
                        >
                          {authorName.charAt(0).toUpperCase()}
                        </div>
                      )}

                      <div className="min-w-0">
                        <p className="font-bold text-white text-base text-start truncate">
                          {authorName}
                        </p>
                        {timeAgo && (
                          <span className="text-xs text-zinc-300 text-start block mt-0.5">
                            {timeAgo}
                          </span>
                        )}
                      </div>
                    </div>

                    <div
                      className="text-amber-400 mb-4 text-sm tracking-widest text-start"
                      aria-label={`${starsDisplay.length} out of 5 stars`}
                    >
                      {starsDisplay}
                    </div>

                    {reviewText && (
                      <p className="text-zinc-200 text-sm leading-relaxed mb-6 font-normal text-start line-clamp-4">
                        &ldquo;{reviewText}&rdquo;
                      </p>
                    )}
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-start">
                    <a
                      href={cardLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-blue-400 hover:text-blue-300 transition-colors inline-flex items-center gap-1.5 font-semibold"
                    >
                      <span>{t('googleBtn')}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <span className="text-[11px] text-zinc-400">Hurghada</span>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="w-full text-center text-zinc-400 py-10 px-6">
            {isRtl
              ? 'لا توجد مراجعات مضافة حالياً في لوحة التحكم.'
              : 'No reviews added in the studio yet.'}
          </div>
        )}

        <style
          dangerouslySetInnerHTML={{
            __html: `
              @keyframes tickerAr {
                0% { transform: translateX(0); }
                100% { transform: translateX(50%); }
              }
              @keyframes tickerLtr {
                0% { transform: translateX(0); }
                100% { transform: translateX(-50%); }
              }
              .review-ticker-ar:hover,
              .review-ticker-ltr:hover {
                animation-play-state: paused;
              }
            `,
          }}
        />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aggregateSchema) }}
      />
    </section>
  );
}

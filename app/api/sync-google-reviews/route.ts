import { NextResponse } from 'next/server';
import { createClient } from '@sanity/client';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const GOOGLE_PLACE_DETAILS_URL = 'https://maps.googleapis.com/maps/api/place/details/json';
const DEFAULT_MAPS_URL = 'https://maps.app.goo.gl/gzKJCPirGvcorPrT7';

interface GooglePlaceReview {
  time?: number;
  author_name?: string;
  rating?: number;
  relative_time_description?: string;
  text?: string;
  author_url?: string;
}

const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'q348evxi',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  token: process.env.SANITY_WRITE_TOKEN,
  useCdn: false,
  apiVersion: '2024-01-01',
});

export async function GET() {
  try {
    const apiKey = process.env.GOOGLE_PLACES_API_KEY;
    const placeId = process.env.NEXT_PUBLIC_GOOGLE_PLACE_ID || process.env.GOOGLE_PLACE_ID;

    if (!apiKey || !placeId) {
      return NextResponse.json(
        { error: 'مفاتيح Google API غير معرفة في البيئة' },
        { status: 400 }
      );
    }

    if (!process.env.SANITY_WRITE_TOKEN) {
      return NextResponse.json(
        { error: 'مفتاح SANITY_WRITE_TOKEN غير معرف في البيئة' },
        { status: 500 }
      );
    }

    const searchParams = new URLSearchParams({
      place_id: placeId,
      fields: 'name,rating,reviews',
      key: apiKey,
      language: 'ar',
    });

    const googleRes = await fetch(
      `${GOOGLE_PLACE_DETAILS_URL}?${searchParams.toString()}`,
      {
        cache: 'no-store',
        signal: AbortSignal.timeout(10000),
      }
    );

    const googleData = await googleRes.json();

    if (googleData.status !== 'OK' && googleData.status !== 'ZERO_RESULTS') {
      console.error('Google API Error:', googleData);
      return NextResponse.json(
        {
          error: `خطأ في Google API: ${googleData.status}`,
          details: googleData.error_message || '',
        },
        { status: 400 }
      );
    }

    const reviews: GooglePlaceReview[] = Array.isArray(googleData.result?.reviews)
      ? googleData.result.reviews
      : [];

    if (reviews.length === 0) {
      return NextResponse.json({
        success: false,
        message: 'لم تُرجع جوجل أي تقييمات لهذا الـ Place ID. يرجى التأكد من الـ Place ID في ملف .env.local',
      });
    }

    let addedCount = 0;

    for (const rev of reviews) {
      const reviewTime = typeof rev.time === 'number' ? rev.time : Date.now() + addedCount;
      const reviewId = `google-review-${reviewTime}`;

      await sanityClient.createOrReplace({
        _id: reviewId,
        _type: 'review',
        authorName: rev.author_name || 'Verified Diver',
        rating: typeof rev.rating === 'number' ? rev.rating : 5,
        dateDescription: rev.relative_time_description || '',
        reviewText: rev.text || '',
        googleUrl: rev.author_url || DEFAULT_MAPS_URL,
      });

      addedCount += 1;
    }

    return NextResponse.json(
      {
        success: true,
        message: `تم جلب ومزامنة ${addedCount} تقييم من Google إلى Sanity بنجاح!`,
      },
      {
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      }
    );
  } catch (error: unknown) {
    console.error('Error syncing reviews:', error);
    const message = error instanceof Error ? error.message : 'Unexpected server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

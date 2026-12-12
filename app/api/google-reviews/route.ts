import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const PLACES_SEARCH_URL = 'https://places.googleapis.com/v1/places:searchText';
const FIELD_MASK = [
  'places.displayName',
  'places.rating',
  'places.userRatingCount',
  'places.reviews.name',
  'places.reviews.relativePublishTimeDescription',
  'places.reviews.rating',
  'places.reviews.text',
  'places.reviews.originalText',
  'places.reviews.authorAttribution',
].join(',');

export async function GET() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: 'Google Places API key is missing' },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(PLACES_SEARCH_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': FIELD_MASK,
      },
      body: JSON.stringify({
        textQuery: 'The Light House Diving Center Long Beach Resort Hurghada',
        locationBias: {
          circle: {
            center: {
              latitude: 27.0831464,
              longitude: 33.8600943,
            },
            radius: 1500.0,
          },
        },
      }),
      cache: 'no-store',
      signal: AbortSignal.timeout(10000),
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Failed to fetch place details', details: data },
        { status: response.status }
      );
    }

    const place = data.places?.[0];

    if (!place) {
      return NextResponse.json({ error: 'Place not found' }, { status: 404 });
    }

    return NextResponse.json(
      {
        name: place.displayName?.text || 'The Light House Diving Center',
        rating: typeof place.rating === 'number' ? place.rating : 0,
        userRatingCount:
          typeof place.userRatingCount === 'number' ? place.userRatingCount : 0,
        reviews: Array.isArray(place.reviews) ? place.reviews : [],
      },
      {
        headers: {
          'Cache-Control': 'no-store, max-age=0',
        },
      }
    );
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unexpected server error';
    return NextResponse.json(
      { error: 'Internal Server Error', details: message },
      { status: 500 }
    );
  }
}

'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface BookingFormProps {
  adultPrice?: number;
  childPrice?: number;
  locale?: string;
  serviceName?: string;
  formTitle?: string | null;
}

const SITE_URL = 'https://www.thelighthousee.com';
const BRAND_NAME = 'The Light House';
const PROVIDER_ID = `${SITE_URL}/#provider`;

function parseCountInput(rawValue: string): number | '' {
  if (rawValue === '') return '';
  const parsed = Number.parseInt(rawValue, 10);
  if (!Number.isFinite(parsed) || parsed < 0) return '';
  return parsed;
}

export default function BookingForm({
  adultPrice = 150,
  childPrice,
  locale = 'en',
  serviceName,
  formTitle,
}: BookingFormProps) {
  const router = useRouter();
  const [date, setDate] = useState('');

  const [adults, setAdults] = useState<number | ''>('');
  const [children, setChildren] = useState<number | ''>('');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [notes, setNotes] = useState('');

  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const numericAdultPrice =
    typeof adultPrice === 'number' && Number.isFinite(adultPrice) && adultPrice > 0
      ? adultPrice
      : Number(adultPrice) || 0;

  const effectiveChildPrice =
    typeof childPrice === 'number' &&
    Number.isFinite(childPrice) &&
    childPrice > 0 &&
    childPrice !== numericAdultPrice
      ? childPrice
      : numericAdultPrice / 2;

  const adultsCount = typeof adults === 'number' ? adults : Number(adults) || 0;
  const childrenCount = typeof children === 'number' ? children : Number(children) || 0;
  const totalCost = adultsCount * numericAdultPrice + childrenCount * effectiveChildPrice;

  const resolvedServiceName = serviceName || 'Diving Tour';
  const displayTitle = formTitle || (serviceName ? `Book: ${serviceName}` : 'Send an Inquiry');

  const bookingOfferJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Offer',
    name: `${resolvedServiceName} — ${BRAND_NAME} Hurghada`,
    price: numericAdultPrice,
    priceCurrency: 'EUR',
    availability: 'https://schema.org/InStock',
    seller: { '@id': PROVIDER_ID },
    areaServed: { '@type': 'Place', name: 'Long Beach Resort, Hurghada, Red Sea, Egypt' },
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const queryParams = new URLSearchParams({
      service: resolvedServiceName,
      date: date || 'Not specified',
      adults: adultsCount.toString(),
      children: childrenCount.toString(),
      total: totalCost.toString(),
      name: fullName,
      email,
      phone,
      country: country || 'Not specified',
      notes: notes || '',
    });

    router.push(`/${locale}/services/checkout?${queryParams.toString()}`);
  };

  return (
    <div
      itemScope
      itemType="https://schema.org/Offer"
      className="max-w-md mx-auto bg-[#101033] border border-blue-600/35 rounded-3xl p-6 md:p-8 shadow-2xl text-white"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bookingOfferJsonLd) }}
      />

      <h3 className="text-2xl font-extrabold mb-6 text-white">
        {isMounted ? displayTitle : 'Send an Inquiry'}
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <div className="flex justify-between text-xs text-amber-400 mb-1 font-semibold">
            <label htmlFor="booking-date">Date</label>
          </div>
          <input
            id="booking-date"
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full bg-white text-zinc-900 rounded-xl px-4 py-3 text-sm focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="flex justify-between text-xs text-amber-400 mb-1 font-semibold">
              <label htmlFor="booking-adults">Adults</label>
              <span>€ {numericAdultPrice}</span>
            </div>
            <input
              id="booking-adults"
              type="number"
              min="1"
              placeholder="0"
              required
              value={adults}
              onChange={(e) => setAdults(parseCountInput(e.target.value))}
              className="w-full bg-white text-zinc-900 rounded-xl px-4 py-3 text-sm focus:outline-none font-bold"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs text-amber-400 mb-1 font-semibold">
              <label htmlFor="booking-children">Children</label>
              <span>€ {effectiveChildPrice}</span>
            </div>
            <input
              id="booking-children"
              type="number"
              min="0"
              placeholder="0"
              value={children}
              onChange={(e) => setChildren(parseCountInput(e.target.value))}
              className="w-full bg-white text-zinc-900 rounded-xl px-4 py-3 text-sm focus:outline-none font-bold"
            />
          </div>
        </div>

        <div>
          <input
            id="booking-full-name"
            type="text"
            placeholder="Full Name"
            aria-label="Full Name"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full bg-white text-zinc-900 rounded-xl px-4 py-3 text-sm focus:outline-none placeholder:text-zinc-500"
          />
        </div>

        <div>
          <input
            id="booking-email"
            type="email"
            placeholder="Email"
            aria-label="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-white text-zinc-900 rounded-xl px-4 py-3 text-sm focus:outline-none placeholder:text-zinc-500"
          />
        </div>

        <div>
          <input
            id="booking-phone"
            type="tel"
            placeholder="Phone"
            aria-label="Phone"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full bg-white text-zinc-900 rounded-xl px-4 py-3 text-sm focus:outline-none placeholder:text-zinc-500"
          />
        </div>

        <div>
          <input
            id="booking-country"
            type="text"
            placeholder="Country (e.g. United Kingdom, Italy...)"
            aria-label="Country"
            required
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full bg-white text-zinc-900 rounded-xl px-4 py-3 text-sm focus:outline-none placeholder:text-zinc-500"
          />
        </div>

        <div>
          <textarea
            id="booking-notes"
            placeholder="Notes"
            aria-label="Notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full bg-white text-zinc-900 rounded-xl px-4 py-3 text-sm focus:outline-none placeholder:text-zinc-500 resize-none"
          />
        </div>

        <div className="flex justify-between items-center pt-2 border-t border-blue-600/30">
          <span className="text-lg font-bold">Total cost</span>
          <span className="text-2xl font-extrabold text-amber-400">€ {totalCost}</span>
        </div>

        <button
          type="submit"
          title="Book Now"
          aria-label="Book Now"
          className="w-full py-4 bg-white hover:bg-zinc-200 text-zinc-900 font-bold rounded-2xl transition-all shadow-lg text-center mt-4 cursor-pointer"
        >
          Book Now
        </button>
      </form>
    </div>
  );
}

'use client';

import { useState, use } from 'react';
import Image from 'next/image';

interface TripItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: 'daily' | 'courses' | 'specialties' | 'trips' | 'private';
  badge: string;
}

const TRIPS_DATA: readonly TripItem[] = [
  { id: 'daily-boat', name: 'Daily Boat Diving (2 Dives + Lunch)', price: 60, image: '/cruises.webp', category: 'daily', badge: 'Daily' },
  { id: 'house-reef', name: 'House Reef Guided / Check Dive', price: 45, image: '/diving.webp', category: 'daily', badge: 'House Reef' },
  { id: 'private-daily-boat', name: 'Private Daily Boat VIP', price: 500, image: '/cruises.webp', category: 'private', badge: 'Private Yacht' },
  { id: 'private-speed-boat', name: 'Private Speedboat Excursion', price: 240, image: '/cruises.webp', category: 'private', badge: 'Speedboat' },
  { id: 'open-water', name: 'PADI Open Water Diver Course', price: 320, image: '/divingcourses.webp', category: 'courses', badge: 'Certification' },
  { id: 'advanced-ow', name: 'PADI Advanced Open Water', price: 260, image: '/divingcourses.webp', category: 'courses', badge: 'Advanced' },
  { id: 'spec-wreck', name: 'Wreck Diving Specialty (Salem Express)', price: 180, image: '/diving.webp', category: 'specialties', badge: 'Specialty' },
  { id: 'spec-nitrox', name: 'Enriched Air (Nitrox) Diver', price: 110, image: '/divingcourses.webp', category: 'specialties', badge: 'Specialty' },
  { id: 'giftun-snorkeling', name: 'Giftun Island Full Day Sea Trip', price: 35, image: '/cruises.webp', category: 'trips', badge: 'Sea Trip' },
];

export default function SearchPage({ params }: { params: Promise<{ locale: string }> }) {
  const resolvedParams = use(params);
  const locale = resolvedParams.locale;

  const [selectedDaysCount, setSelectedDaysCount] = useState<number>(3);
  const [itinerary, setItinerary] = useState([
    { day: 1, date: '', tripId: 'house-reef' },
    { day: 2, date: '', tripId: 'daily-boat' },
    { day: 3, date: '', tripId: 'private-daily-boat' },
    { day: 4, date: '', tripId: 'private-speed-boat' },
  ]);

  const [adults, setAdults] = useState<number>(1);
  const [children, setChildren] = useState<number>(0);

  const [acceptTerms, setAcceptTerms] = useState(false);
  const [acceptRefund, setAcceptRefund] = useState(false);
  const [saveCard, setSaveCard] = useState(false);

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [depositData, setDepositData] = useState({
    fullName: '',
    email: '',
    phone: '',
    ticketNumber: '',
    purpose: '',
    amount: '50',
  });

  const [loading, setLoading] = useState(false);

  const calculateTotal = () => {
    let dayTotal = 0;
    for (let i = 0; i < selectedDaysCount; i++) {
      const trip = TRIPS_DATA.find((t) => t.id === itinerary[i].tripId);
      if (trip) {
        if (trip.category === 'private') {
          dayTotal += trip.price;
        } else {
          dayTotal += trip.price * adults + trip.price * 0.5 * children;
        }
      }
    }
    return dayTotal;
  };

  const updateDayTrip = (dayIndex: number, tripId: string) => {
    setItinerary((prev) => {
      const updated = [...prev];
      updated[dayIndex] = { ...updated[dayIndex], tripId };
      return updated;
    });
  };

  const updateDayDate = (dayIndex: number, date: string) => {
    setItinerary((prev) => {
      const updated = [...prev];
      updated[dayIndex] = { ...updated[dayIndex], date };
      return updated;
    });
  };

  const handleWhatsAppInquiry = () => {
    let details = `Hello The Lighthouse Diving Center!%0A*Plan & Pay Request (%2F${locale}):*%0A`;
    details += `• Adults: ${adults}, Children: ${children}%0A`;
    for (let i = 0; i < selectedDaysCount; i++) {
      const trip = TRIPS_DATA.find((t) => t.id === itinerary[i].tripId);
      details += `• Day ${i + 1} (${itinerary[i].date || 'Date TBD'}): ${trip?.name} (€${trip?.price})%0A`;
    }
    details += `*Total Estimate:* €${calculateTotal()}`;
    window.open(`https://wa.me/201036930803?text=${details}`, '_blank', 'noopener,noreferrer');
  };

  const handlePayment = async (amount: number, reason: string, ticket?: string) => {
    setErrorMessage(null);

    if (!acceptTerms || !acceptRefund) {
      setErrorMessage('Please accept QNB Terms & Conditions and Refund Policy before proceeding.');
      return;
    }

    if (!amount || amount <= 0) {
      setErrorMessage('Please enter a valid payment amount.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/create-payment-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount,
          currency: 'EUR',
          description: reason,
          ticketNumber: ticket || `LHD-${Date.now().toString().slice(-4)}`,
          saveCard,
          customerName: depositData.fullName,
          customerEmail: depositData.email,
          customerPhone: depositData.phone,
        }),
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data = await res.json();
      if (data?.checkoutUrl && typeof window !== 'undefined') {
        window.location.assign(data.checkoutUrl);
      } else {
        setErrorMessage('Payment session could not be created. Please try again.');
      }
    } catch (err) {
      console.error('Payment checkout session error:', err);
      setErrorMessage('Payment gateway connection failed. Please contact center support.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="w-full min-h-screen bg-black text-white pt-36 pb-28 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-widest backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            Direct Booking & Live Pricing
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight">
            Plan <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">& Pay</span>
          </h1>
          <p className="text-zinc-400 text-base md:text-lg font-light leading-relaxed">
            Customize your Red Sea diving schedule, book daily boat trips, private yachts, or settle your booking deposits instantly.
          </p>

          {/* تنبيه الأخطاء الآمن بدون alert */}
          {errorMessage && (
            <div className="p-4 rounded-xl bg-red-950/80 border border-red-500/50 text-red-200 text-sm">
              {errorMessage}
            </div>
          )}
        </div>

        {/* 1. بناء باقة الأيام المرنة */}
        <div className="bg-gradient-to-b from-zinc-900/90 to-zinc-950/95 border border-zinc-800/90 rounded-3xl p-6 lg:p-10 backdrop-blur-2xl shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-6 mb-8 pb-6 border-b border-zinc-800">
            <div>
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <span className="text-cyan-400">01.</span> Dive Itinerary Builder
              </h2>
              <p className="text-xs text-zinc-400 mt-1">Select duration and pick from standard or private boat options.</p>
            </div>

            <div className="flex items-center gap-2 bg-black/80 p-1.5 rounded-2xl border border-zinc-800">
              {[1, 2, 3, 4].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setSelectedDaysCount(num)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    selectedDaysCount === num
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {num} {num === 1 ? 'Day' : 'Days'}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-3 bg-black/80 px-4 py-2 rounded-2xl border border-zinc-800 text-xs">
                <span className="text-zinc-400">Adults:</span>
                <button type="button" onClick={() => setAdults((prev) => Math.max(1, prev - 1))} className="w-6 h-6 rounded bg-zinc-900 text-cyan-400 font-bold">-</button>
                <span className="text-white font-bold text-sm">{adults}</span>
                <button type="button" onClick={() => setAdults((prev) => prev + 1)} className="w-6 h-6 rounded bg-zinc-900 text-cyan-400 font-bold">+</button>
              </div>
              <div className="flex items-center gap-3 bg-black/80 px-4 py-2 rounded-2xl border border-zinc-800 text-xs">
                <span className="text-zinc-400">Children:</span>
                <button type="button" onClick={() => setChildren((prev) => Math.max(0, prev - 1))} className="w-6 h-6 rounded bg-zinc-900 text-cyan-400 font-bold">-</button>
                <span className="text-white font-bold text-sm">{children}</span>
                <button type="button" onClick={() => setChildren((prev) => prev + 1)} className="w-6 h-6 rounded bg-zinc-900 text-cyan-400 font-bold">+</button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {itinerary.slice(0, selectedDaysCount).map((item, idx) => {
                const currentTrip = TRIPS_DATA.find((t) => t.id === item.tripId);
                return (
                  <div key={item.day} className="bg-black/60 border border-zinc-800/90 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4 hover:border-cyan-500/50 transition-all">
                    <span className="px-3 py-1 rounded-lg bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 font-mono font-bold text-xs">
                      Day 0{idx + 1}
                    </span>

                    <div className="relative w-full sm:w-28 h-20 rounded-xl overflow-hidden bg-zinc-900 flex-shrink-0 border border-zinc-800">
                      <Image
                        src={currentTrip?.image || '/diving.webp'}
                        alt={currentTrip?.name || 'Trip'}
                        fill
                        sizes="(max-width: 640px) 100vw, 112px"
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1 w-full space-y-2">
                      <div className="flex items-center gap-2">
                        <input
                          type="date"
                          value={item.date}
                          aria-label={`Select date for Day ${idx + 1}`}
                          onChange={(e) => updateDayDate(idx, e.target.value)}
                          className="w-full bg-zinc-900/90 border border-zinc-800 rounded-xl px-3 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-cyan-500"
                        />
                        {currentTrip?.badge && (
                          <span className="text-[10px] px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-cyan-400 whitespace-nowrap">
                            {currentTrip.badge}
                          </span>
                        )}
                      </div>
                      <select
                        value={item.tripId}
                        aria-label={`Select trip for Day ${idx + 1}`}
                        onChange={(e) => updateDayTrip(idx, e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-3.5 py-2.5 text-sm text-white font-medium focus:outline-none focus:border-cyan-500"
                      >
                        {TRIPS_DATA.map((trip) => (
                          <option key={trip.id} value={trip.id}>
                            {trip.name} — €{trip.price} {trip.category === 'private' ? '(Private Boat)' : '/ person'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ملخص الحساب ودفع الباقة */}
            <div className="bg-gradient-to-b from-zinc-900/90 to-black border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between shadow-2xl">
              <div>
                <h3 className="text-xl font-bold text-white mb-1">Booking Summary</h3>
                <p className="text-xs text-zinc-400 mb-6">{selectedDaysCount} Days Package • Dynamic Total</p>

                <div className="bg-zinc-950/80 rounded-2xl p-4 border border-zinc-800/80 mb-6 space-y-2">
                  <div className="flex justify-between text-xs text-zinc-400">
                    <span>Duration:</span>
                    <span className="text-white">{selectedDaysCount} Days</span>
                  </div>
                  <div className="flex justify-between text-xs text-zinc-400">
                    <span>Guests:</span>
                    <span className="text-white">{adults} Adults, {children} Children</span>
                  </div>
                  <div className="border-t border-zinc-800 pt-3 flex items-baseline justify-between">
                    <span className="text-sm font-semibold text-zinc-300">Total Calculation:</span>
                    <span className="text-3xl font-black text-cyan-400">€{calculateTotal()}</span>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-zinc-400 mb-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={acceptTerms} onChange={(e) => setAcceptTerms(e.target.checked)} className="rounded accent-cyan-500" />
                    <span>Accept QNB Terms & Conditions</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={acceptRefund} onChange={(e) => setAcceptRefund(e.target.checked)} className="rounded accent-cyan-500" />
                    <span>Refund & Cancellation Policy</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={saveCard} onChange={(e) => setSaveCard(e.target.checked)} className="rounded accent-cyan-500" />
                    <span>Save card securely for future bookings</span>
                  </label>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={handleWhatsAppInquiry}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl transition flex items-center justify-center text-sm shadow-lg shadow-emerald-900/30"
                >
                  <span>WhatsApp Inquiry</span>
                </button>
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => handlePayment(calculateTotal(), `${selectedDaysCount}-Day Diving Package`)}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-black py-4 rounded-xl transition flex items-center justify-center text-sm shadow-lg shadow-cyan-500/30 disabled:opacity-50"
                >
                  <span>{loading ? 'Connecting QNB Gateway...' : 'Pay Package With Card'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 2. كارت الديبوزيت السريع */}
        <div className="bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 border border-cyan-500/30 rounded-3xl p-6 lg:p-10 backdrop-blur-2xl shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-zinc-800">
            <div>
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <span className="text-cyan-400">02.</span> Quick Deposit & Ticket Payment
              </h3>
              <p className="text-xs text-zinc-400 mt-1">Settle a specific booking deposit, ticket balance, or private excursion.</p>
            </div>

            <div className="flex items-center gap-3 bg-black/60 px-4 py-2 rounded-2xl border border-zinc-800">
              <span className="text-[11px] text-zinc-500 font-mono">QNB MPGS:</span>
              <span className="px-2 py-0.5 bg-zinc-900 border border-zinc-700 rounded text-xs font-bold text-white">VISA</span>
              <span className="px-2 py-0.5 bg-zinc-900 border border-zinc-700 rounded text-xs font-bold text-white">MasterCard</span>
              <span className="px-2 py-0.5 bg-zinc-900 border border-zinc-700 rounded text-xs font-bold text-emerald-400">Meeza</span>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handlePayment(Number(depositData.amount), depositData.purpose, depositData.ticketNumber);
            }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                required
                placeholder="Guest Full Name"
                aria-label="Guest Full Name"
                value={depositData.fullName}
                onChange={(e) => setDepositData({ ...depositData, fullName: e.target.value })}
                className="w-full bg-black/80 border border-zinc-800 rounded-xl px-4 py-3 text-white text-sm focus:border-cyan-500 focus:outline-none"
              />
              <input
                type="email"
                required
                placeholder="Email Address (Receipt)"
                aria-label="Email Address (Receipt)"
                value={depositData.email}
                onChange={(e) => setDepositData({ ...depositData, email: e.target.value })}
                className="w-full bg-black/80 border border-zinc-800 rounded-xl px-4 py-3 text-white text-sm focus:border-cyan-500 focus:outline-none"
              />
              <input
                type="tel"
                required
                placeholder="WhatsApp / Phone Number"
                aria-label="WhatsApp / Phone Number"
                value={depositData.phone}
                onChange={(e) => setDepositData({ ...depositData, phone: e.target.value })}
                className="w-full bg-black/80 border border-zinc-800 rounded-xl px-4 py-3 text-white text-sm focus:border-cyan-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Ticket / Booking Ref (Optional)"
                aria-label="Ticket / Booking Ref (Optional)"
                value={depositData.ticketNumber}
                onChange={(e) => setDepositData({ ...depositData, ticketNumber: e.target.value })}
                className="w-full bg-black/80 border border-zinc-800 rounded-xl px-4 py-3 text-white text-sm focus:border-cyan-500 focus:outline-none"
              />
              <input
                type="text"
                required
                placeholder="Payment Reason (e.g. Deposit for Private Speedboat)"
                aria-label="Payment Reason"
                value={depositData.purpose}
                onChange={(e) => setDepositData({ ...depositData, purpose: e.target.value })}
                className="md:col-span-2 w-full bg-black/80 border border-zinc-800 rounded-xl px-4 py-3 text-white text-sm focus:border-cyan-500 focus:outline-none"
              />
            </div>

            <div className="bg-black/60 border border-zinc-800/80 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                <span className="text-xs text-zinc-400 mr-2">Presets:</span>
                {['50', '100', '240', '500'].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setDepositData({ ...depositData, amount: preset })}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      depositData.amount === preset
                        ? 'bg-cyan-500 text-black shadow-md shadow-cyan-500/30'
                        : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                    }`}
                  >
                    €{preset}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3 w-full md:w-auto">
                <div className="relative flex-1 md:w-44">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-cyan-400 font-bold text-sm">€</span>
                  <input
                    type="number"
                    required
                    min="1"
                    placeholder="Amount"
                    aria-label="Payment Amount"
                    value={depositData.amount}
                    onChange={(e) => setDepositData({ ...depositData, amount: e.target.value })}
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-xl pl-8 pr-4 py-3 text-white font-bold text-lg focus:border-cyan-500 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-8 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-black rounded-xl transition shadow-lg shadow-cyan-500/30 disabled:opacity-50 whitespace-nowrap"
                >
                  Pay Deposit
                </button>
              </div>
            </div>
          </form>
        </div>

      </div>
    </main>
  );
}

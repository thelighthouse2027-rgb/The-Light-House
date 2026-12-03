'use client';

import { useState, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface OfficialTrip {
  readonly id: string;
  readonly name: string;
  readonly price: number;
  readonly image: string;
  readonly serviceUrl: string;
  readonly badge: string;
}

// الرحلات الأصلية المعتمدة في الموقع فقط بروابط خدماتها وأسعارها الرسمية
const OFFICIAL_TRIPS: readonly OfficialTrip[] = [
  {
    id: 'daily-boat-diving',
    name: 'Daily Boat Diving (2 Dives + Lunch)',
    price: 60,
    image: '/cruises.webp',
    serviceUrl: '/services/daily-diving',
    badge: 'Daily Boat',
  },
  {
    id: 'house-reef-dive',
    name: 'House Reef Guided Dive / Check Dive',
    price: 45,
    image: '/diving.webp',
    serviceUrl: '/services/daily-diving',
    badge: 'House Reef',
  },
  {
    id: 'open-water-course',
    name: 'PADI Open Water Diver Course',
    price: 320,
    image: '/divingcourses.webp',
    serviceUrl: '/services/courses',
    badge: 'PADI Course',
  },
  {
    id: 'advanced-ow-course',
    name: 'PADI Advanced Open Water Diver Course',
    price: 260,
    image: '/divingcourses.webp',
    serviceUrl: '/services/courses',
    badge: 'PADI Advanced',
  },
  {
    id: 'rescue-diver-course',
    name: 'PADI Rescue Diver Course',
    price: 350,
    image: '/divingcourses.webp',
    serviceUrl: '/services/courses',
    badge: 'Rescue',
  },
  {
    id: 'salem-express-wreck',
    name: 'Salem Express Wreck Special Dive Trip',
    price: 180,
    image: '/diving.webp',
    serviceUrl: '/services/daily-diving',
    badge: 'Specialty Dive',
  },
  {
    id: 'nitrox-specialty',
    name: 'Enriched Air (Nitrox) Diver Specialty',
    price: 110,
    image: '/divingcourses.webp',
    serviceUrl: '/services/courses',
    badge: 'Specialty',
  },
  {
    id: 'giftun-snorkeling',
    name: 'Giftun Island Full Day Snorkeling Excursion',
    price: 35,
    image: '/cruises.webp',
    serviceUrl: '/services/boat-trips',
    badge: 'Sea Excursion',
  },
];

export default function PlanAndPayPage({ params }: { params: Promise<{ locale: string }> }) {
  const resolvedParams = use(params);
  const locale = resolvedParams.locale;

  const [selectedDaysCount, setSelectedDaysCount] = useState<number>(3);
  const [itinerary, setItinerary] = useState([
    { day: 1, date: '', tripId: 'house-reef-dive' },
    { day: 2, date: '', tripId: 'daily-boat-diving' },
    { day: 3, date: '', tripId: 'salem-express-wreck' },
    { day: 4, date: '', tripId: 'giftun-snorkeling' },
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

  const calculateTotal = (): number => {
    let total = 0;
    for (let i = 0; i < selectedDaysCount; i += 1) {
      const current = itinerary[i];
      if (!current) continue;
      const trip = OFFICIAL_TRIPS.find((t) => t.id === current.tripId);
      if (trip) {
        total += trip.price * adults + trip.price * 0.5 * children;
      }
    }
    return total;
  };

  const updateDayTrip = (dayIndex: number, tripId: string): void => {
    setItinerary((prev) => {
      const updated = [...prev];
      if (updated[dayIndex]) {
        updated[dayIndex] = { ...updated[dayIndex], tripId };
      }
      return updated;
    });
  };

  const updateDayDate = (dayIndex: number, date: string): void => {
    setItinerary((prev) => {
      const updated = [...prev];
      if (updated[dayIndex]) {
        updated[dayIndex] = { ...updated[dayIndex], date };
      }
      return updated;
    });
  };

  const handleWhatsAppInquiry = (): void => {
    let details = `Hello The Light House Diving Center!%0A*Plan & Pay Booking Request:*%0A`;
    details += `• Adults: ${adults}, Children: ${children}%0A`;
    for (let i = 0; i < selectedDaysCount; i += 1) {
      const item = itinerary[i];
      if (!item) continue;
      const trip = OFFICIAL_TRIPS.find((t) => t.id === item.tripId);
      details += `• Day 0${i + 1} (${item.date || 'Date TBD'}): ${trip?.name ?? ''} (€${trip?.price ?? 0})%0A`;
    }
    details += `*Calculated Total:* €${calculateTotal()}`;
    window.open(`https://wa.me/201036930803?text=${details}`, '_blank', 'noopener,noreferrer');
  };

  const processPayment = async (amount: number, reason: string, ticket?: string): Promise<void> => {
    setErrorMessage(null);

    if (!acceptTerms || !acceptRefund) {
      setErrorMessage('Please accept the Terms & Conditions and Refund Policy before proceeding.');
      return;
    }

    if (!amount || amount <= 0) {
      setErrorMessage('Please specify a valid payment amount.');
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
        throw new Error(`Payment error: ${res.status}`);
      }

      const data = await res.json();
      if (data?.checkoutUrl && typeof window !== 'undefined') {
        window.location.assign(data.checkoutUrl);
      } else {
        setErrorMessage('Could not establish secure payment session with QNB gateway.');
      }
    } catch (err: unknown) {
      console.error('Payment checkout session error:', err);
      setErrorMessage('Payment gateway connection failed. Please contact center reception.');
    } finally {
      setLoading(false);
    }
  };

  const onPackagePay = (): void => {
    void processPayment(calculateTotal(), `${selectedDaysCount}-Day Diving Package`);
  };

  const onDepositSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    void processPayment(Number(depositData.amount), depositData.purpose, depositData.ticketNumber);
  };

  return (
    <main className="w-full min-h-screen bg-[#07090e] text-white pt-32 pb-28 px-4 sm:px-6 antialiased">
      <div className="max-w-7xl mx-auto space-y-14">
        
        {/* هيدر احترافي مع علامة الأمان المالي */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-400 text-xs font-bold uppercase tracking-wider backdrop-blur-md shadow-[0_0_20px_rgba(6,182,212,0.15)]">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            Official The Light House Reservation & Payment
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight">
            Plan <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">& Pay</span>
          </h1>
          <p className="text-zinc-300 text-sm md:text-base font-normal leading-relaxed">
            Customize your Red Sea diving schedule, verify tour details on our official pages, and pay your deposit securely via QNB MPGS Gateway.
          </p>

          {errorMessage && (
            <div className="p-4 rounded-2xl bg-red-950/90 border border-red-500/80 text-red-200 text-xs sm:text-sm font-semibold shadow-lg">
              {errorMessage}
            </div>
          )}
        </div>

        {/* 1. أداة بناء الباقة وتفصيل الرحلات */}
        <div className="bg-[#0b0f19] border border-zinc-800 rounded-3xl p-6 lg:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.8)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

          <div className="flex flex-wrap items-center justify-between gap-6 mb-8 pb-6 border-b border-zinc-800">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2.5">
                <span className="px-2.5 py-0.5 rounded-lg bg-cyan-500/10 text-cyan-400 text-sm font-mono border border-cyan-500/30">01</span>
                Custom Diving Itinerary
              </h2>
              <p className="text-xs text-zinc-400 mt-1">Select diving days and review direct links for each trip.</p>
            </div>

            {/* محدد الأيام */}
            <div className="flex items-center gap-1.5 bg-black/80 p-1.5 rounded-2xl border border-zinc-800">
              {[1, 2, 3, 4].map((num) => (
                <button
                  key={`day-btn-${num}`}
                  type="button"
                  onClick={() => setSelectedDaysCount(num)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    selectedDaysCount === num
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
                  }`}
                >
                  {num} {num === 1 ? 'Day' : 'Days'}
                </button>
              ))}
            </div>

            {/* عداد الأفراد */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-3 bg-black/80 px-4 py-2 rounded-2xl border border-zinc-800 text-xs">
                <span className="text-zinc-400 font-medium">Adults:</span>
                <button type="button" aria-label="Decrease adults count" onClick={() => setAdults((prev) => Math.max(1, prev - 1))} className="w-6 h-6 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-cyan-400 font-bold flex items-center justify-center">-</button>
                <span className="text-white font-bold text-sm w-4 text-center">{adults}</span>
                <button type="button" aria-label="Increase adults count" onClick={() => setAdults((prev) => prev + 1)} className="w-6 h-6 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-cyan-400 font-bold flex items-center justify-center">+</button>
              </div>
              <div className="flex items-center gap-3 bg-black/80 px-4 py-2 rounded-2xl border border-zinc-800 text-xs">
                <span className="text-zinc-400 font-medium">Children:</span>
                <button type="button" aria-label="Decrease children count" onClick={() => setChildren((prev) => Math.max(0, prev - 1))} className="w-6 h-6 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-cyan-400 font-bold flex items-center justify-center">-</button>
                <span className="text-white font-bold text-sm w-4 text-center">{children}</span>
                <button type="button" aria-label="Increase children count" onClick={() => setChildren((prev) => prev + 1)} className="w-6 h-6 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-cyan-400 font-bold flex items-center justify-center">+</button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* قائمة كروت الأيام */}
            <div className="lg:col-span-2 space-y-4">
              {itinerary.slice(0, selectedDaysCount).map((item, idx) => {
                const currentTrip = OFFICIAL_TRIPS.find((t) => t.id === item.tripId);
                return (
                  <div
                    key={`day-slot-${item.day}`}
                    className="bg-black/60 border border-zinc-800/90 hover:border-cyan-500/50 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4 transition-all duration-300"
                  >
                    <div className="flex sm:flex-col items-center justify-between w-full sm:w-auto gap-2">
                      <span className="px-3 py-1 rounded-xl bg-cyan-950/80 border border-cyan-500/40 text-cyan-400 font-mono font-bold text-xs uppercase">
                        Day 0{idx + 1}
                      </span>
                    </div>

                    {/* صورة الرحلة */}
                    <div className="relative w-full sm:w-28 h-20 rounded-xl overflow-hidden bg-zinc-900 flex-shrink-0 border border-zinc-800">
                      <Image
                        src={currentTrip?.image || '/diving.webp'}
                        alt={currentTrip?.name || 'Trip'}
                        fill
                        sizes="(max-width: 640px) 100vw, 112px"
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1 w-full space-y-2.5">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                        
                        {/* بوكس التاريخ عالي الوضوح والتباين */}
                        <div className="flex-1">
                          <label className="block text-[11px] font-semibold text-zinc-300 mb-1">
                            Dive Date:
                          </label>
                          <input
                            type="date"
                            value={item.date}
                            aria-label={`Select date for Day ${idx + 1}`}
                            onChange={(e) => updateDayDate(idx, e.target.value)}
                            style={{ colorScheme: 'dark' }}
                            className="w-full bg-[#131926] text-white font-medium border border-zinc-700 hover:border-cyan-500 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-cyan-400 transition-colors"
                          />
                        </div>

                        {/* زر الرابط للموقع لمشاهدة تفاصيل الرحلة في صفحة السيرفس */}
                        {currentTrip && (
                          <div className="sm:self-end">
                            <Link
                              href={`/${locale}${currentTrip.serviceUrl}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-cyan-950/90 text-cyan-400 hover:text-cyan-300 border border-zinc-700 hover:border-cyan-500/50 text-xs font-bold transition-all shadow-sm"
                            >
                              <span>View Specs</span>
                              <span className="text-xs">↗</span>
                            </Link>
                          </div>
                        )}
                      </div>

                      {/* اختيار النشاط أو الكورس */}
                      <div>
                        <label className="block text-[11px] font-semibold text-zinc-300 mb-1">
                          Select Activity / Course:
                        </label>
                        <select
                          value={item.tripId}
                          aria-label={`Select activity for Day ${idx + 1}`}
                          onChange={(e) => updateDayTrip(idx, e.target.value)}
                          className="w-full bg-[#131926] border border-zinc-700 hover:border-cyan-500 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white font-semibold focus:outline-none focus:border-cyan-400 transition-colors"
                        >
                          {OFFICIAL_TRIPS.map((trip) => (
                            <option key={`trip-opt-${trip.id}`} value={trip.id} className="bg-zinc-950 text-white">
                              [{trip.badge}] {trip.name} — €{trip.price}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ملخص الحساب والدفع المباشر */}
            <div className="bg-gradient-to-b from-black via-zinc-950 to-black border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between shadow-2xl relative">
              <div>
                <h3 className="text-lg font-black text-white mb-1">Booking Summary</h3>
                <p className="text-xs text-zinc-400 mb-5">{selectedDaysCount} Days Plan • Official Hurghada Rates</p>

                <div className="bg-[#10141f] rounded-2xl p-4 border border-zinc-800 mb-6 space-y-2.5">
                  <div className="flex justify-between text-xs text-zinc-400">
                    <span>Duration:</span>
                    <span className="text-white font-semibold">{selectedDaysCount} Days</span>
                  </div>
                  <div className="flex justify-between text-xs text-zinc-400">
                    <span>Guests:</span>
                    <span className="text-white font-semibold">{adults} Adults, {children} Children</span>
                  </div>
                  <div className="border-t border-zinc-800 pt-3 flex items-baseline justify-between">
                    <span className="text-xs sm:text-sm font-bold text-zinc-300">Total Calculation:</span>
                    <span className="text-3xl font-black text-cyan-400 tracking-tight">€{calculateTotal()}</span>
                  </div>
                </div>

                {/* سياسات الخصوصية والاسترجاع الرسمية بروابطها المباشرة */}
                <div className="space-y-3 text-xs text-zinc-400 mb-6">
                  <label className="flex items-start gap-2.5 cursor-pointer hover:text-zinc-300 transition-colors">
                    <input type="checkbox" checked={acceptTerms} onChange={(e) => setAcceptTerms(e.target.checked)} className="rounded accent-cyan-500 mt-0.5" />
                    <span>
                      I agree to the{' '}
                      <Link href={`/${locale}/terms`} target="_blank" className="text-cyan-400 underline hover:text-cyan-300">
                        Terms & Conditions
                      </Link>
                    </span>
                  </label>
                  <label className="flex items-start gap-2.5 cursor-pointer hover:text-zinc-300 transition-colors">
                    <input type="checkbox" checked={acceptRefund} onChange={(e) => setAcceptRefund(e.target.checked)} className="rounded accent-cyan-500 mt-0.5" />
                    <span>
                      I acknowledge the{' '}
                      <Link href={`/${locale}/privacy-policy`} target="_blank" className="text-cyan-400 underline hover:text-cyan-300">
                        Refund & Privacy Policy
                      </Link>
                    </span>
                  </label>
                  <label className="flex items-start gap-2.5 cursor-pointer hover:text-zinc-300 transition-colors">
                    <input type="checkbox" checked={saveCard} onChange={(e) => setSaveCard(e.target.checked)} className="rounded accent-cyan-500 mt-0.5" />
                    <span>Save card securely for future center bookings</span>
                  </label>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={handleWhatsAppInquiry}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl transition flex items-center justify-center gap-2 text-xs sm:text-sm shadow-lg shadow-emerald-950/40"
                >
                  <span>WhatsApp Inquiry</span>
                </button>
                <button
                  type="button"
                  disabled={loading}
                  onClick={onPackagePay}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-black py-4 rounded-xl transition flex items-center justify-center text-xs sm:text-sm shadow-lg shadow-cyan-500/25 disabled:opacity-50"
                >
                  <span>{loading ? 'Connecting QNB Gateway...' : 'Pay Package Online'}</span>
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* 2. كارت الديبوزيت السريع بنظام البطاقة الائتمانية الفاخرة */}
        <div className="bg-gradient-to-br from-[#0c101c] via-[#080b13] to-[#04060a] border border-cyan-500/30 rounded-3xl p-6 lg:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.9)] relative overflow-hidden">
          
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-zinc-800">
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2.5">
                <span className="px-2.5 py-0.5 rounded-lg bg-cyan-500/10 text-cyan-400 text-sm font-mono border border-cyan-500/30">02</span>
                Quick Booking Deposit & Balance Payment
              </h3>
              <p className="text-xs text-zinc-400 mt-1">Settle your dive reservation deposit or ticket invoice directly.</p>
            </div>

            {/* علامات الكروت الرسمية والـ MPGS */}
            <div className="flex items-center gap-2.5 bg-black/80 px-4 py-2 rounded-2xl border border-zinc-800">
              <span className="text-[11px] text-zinc-400 font-mono uppercase tracking-wider">Secured via QNB:</span>
              <span className="px-2.5 py-1 bg-zinc-900 border border-zinc-700 rounded-lg text-xs font-black text-white">VISA</span>
              <span className="px-2.5 py-1 bg-zinc-900 border border-zinc-700 rounded-lg text-xs font-black text-amber-400">MasterCard</span>
              <span className="px-2.5 py-1 bg-zinc-900 border border-zinc-700 rounded-lg text-xs font-black text-emerald-400">Meeza</span>
            </div>
          </div>

          <form onSubmit={onDepositSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Guest Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Michael Schmidt"
                  aria-label="Guest Full Name"
                  value={depositData.fullName}
                  onChange={(e) => setDepositData({ ...depositData, fullName: e.target.value })}
                  className="w-full bg-[#131926] border border-zinc-700 rounded-xl px-4 py-3 text-white text-sm focus:border-cyan-400 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Email (For Digital Receipt)</label>
                <input
                  type="email"
                  required
                  placeholder="diver@example.com"
                  aria-label="Email Address"
                  value={depositData.email}
                  onChange={(e) => setDepositData({ ...depositData, email: e.target.value })}
                  className="w-full bg-[#131926] border border-zinc-700 rounded-xl px-4 py-3 text-white text-sm focus:border-cyan-400 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">WhatsApp / Mobile Number</label>
                <input
                  type="tel"
                  required
                  placeholder="+20 100 000 0000"
                  aria-label="WhatsApp Number"
                  value={depositData.phone}
                  onChange={(e) => setDepositData({ ...depositData, phone: e.target.value })}
                  className="w-full bg-[#131926] border border-zinc-700 rounded-xl px-4 py-3 text-white text-sm focus:border-cyan-400 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Ticket / Voucher Ref (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. LHD-884"
                  aria-label="Ticket Reference"
                  value={depositData.ticketNumber}
                  onChange={(e) => setDepositData({ ...depositData, ticketNumber: e.target.value })}
                  className="w-full bg-[#131926] border border-zinc-700 rounded-xl px-4 py-3 text-white text-sm focus:border-cyan-400 focus:outline-none transition-colors"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">Payment Purpose / Notes</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 50% Deposit for Salem Express wreck dive and Nitrox course"
                  aria-label="Payment Purpose"
                  value={depositData.purpose}
                  onChange={(e) => setDepositData({ ...depositData, purpose: e.target.value })}
                  className="w-full bg-[#131926] border border-zinc-700 rounded-xl px-4 py-3 text-white text-sm focus:border-cyan-400 focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* أزرار المبالغ الجاهزة وإدخال المبلغ الفعلي */}
            <div className="bg-black/60 border border-zinc-800 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                <span className="text-xs text-zinc-400 mr-2 font-medium">Quick Presets:</span>
                {['35', '50', '60', '100', '180'].map((preset) => (
                  <button
                    key={`preset-val-${preset}`}
                    type="button"
                    onClick={() => setDepositData({ ...depositData, amount: preset })}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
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
                    className="w-full bg-[#131926] border border-zinc-700 rounded-xl pl-8 pr-4 py-3 text-white font-black text-lg focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-8 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-black rounded-xl transition shadow-[0_0_25px_rgba(6,182,212,0.3)] disabled:opacity-50 whitespace-nowrap text-sm"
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

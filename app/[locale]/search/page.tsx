'use client';

import { useState, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';

interface OfficialTripItem {
  readonly id: string;
  readonly name: string;
  readonly price: number;
  readonly image: string;
  readonly serviceUrl: string;
  readonly badge: string;
}

// قائمة رحلات وخدمات المركز المعتمدة في الموقع فقط
const OFFICIAL_TRIPS: readonly OfficialTripItem[] = [
  {
    id: 'house-reef-dive',
    name: 'House Reef Guided Dive / Check Dive',
    price: 45,
    image: '/diving.webp',
    serviceUrl: '/services/daily-diving',
    badge: 'House Reef',
  },
  {
    id: 'daily-boat-diving',
    name: 'Daily Boat Diving (2 Dives + Lunch)',
    price: 60,
    image: '/cruises.webp',
    serviceUrl: '/services/daily-diving',
    badge: 'Daily Boat',
  },
  {
    id: 'open-water-course',
    name: 'PADI Open Water Diver Course',
    price: 320,
    image: '/divingcourses.webp',
    serviceUrl: '/services/courses',
    badge: 'Beginner',
  },
  {
    id: 'advanced-ow-course',
    name: 'PADI Advanced Open Water Course',
    price: 260,
    image: '/divingcourses.webp',
    serviceUrl: '/services/courses',
    badge: 'Advanced',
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
    name: 'Salem Express Wreck Special Dive',
    price: 180,
    image: '/diving.webp',
    serviceUrl: '/services/daily-diving',
    badge: 'Specialty',
  },
  {
    id: 'nitrox-specialty',
    name: 'Enriched Air (Nitrox) Diver Course',
    price: 110,
    image: '/divingcourses.webp',
    serviceUrl: '/services/courses',
    badge: 'Specialty',
  },
  {
    id: 'giftun-snorkeling',
    name: 'Giftun Island Full Day Snorkeling Trip',
    price: 35,
    image: '/cruises.webp',
    serviceUrl: '/services/boat-trips',
    badge: 'Sea Trip',
  },
];

export default function SearchPage({ params }: { params: Promise<{ locale: string }> }) {
  const resolvedParams = use(params);
  const locale = resolvedParams.locale;
  const t = useTranslations('PlanAndPay');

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
    let details = `Hello The Lighthouse Diving Center!%0A*Plan & Pay Request (%2F${locale}):*%0A`;
    details += `• Adults: ${adults}, Children: ${children}%0A`;
    for (let i = 0; i < selectedDaysCount; i += 1) {
      const item = itinerary[i];
      if (!item) continue;
      const trip = OFFICIAL_TRIPS.find((t) => t.id === item.tripId);
      details += `• Day ${i + 1} (${item.date || 'Date TBD'}): ${trip?.name ?? ''} (€${trip?.price ?? 0})%0A`;
    }
    details += `*Total Estimate:* €${calculateTotal()}`;
    window.open(`https://wa.me/201036930803?text=${details}`, '_blank', 'noopener,noreferrer');
  };

  const handlePrint = (): void => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const processPayment = async (amount: number, reason: string, ticket?: string): Promise<void> => {
    setErrorMessage(null);

    if (!acceptTerms || !acceptRefund) {
      setErrorMessage('Please accept QNB Terms & Conditions and Refund Policy.');
      return;
    }

    if (!amount || amount <= 0) {
      setErrorMessage('Please enter a valid amount.');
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
        setErrorMessage('Unable to initialize payment gateway session.');
      }
    } catch (err: unknown) {
      console.error('Payment checkout session error:', err);
      setErrorMessage('Payment gateway connection failed. Please contact center support.');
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

  // بيانات الـ Schema للـ SEO المعتمدة من جوجل
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: 'Custom Red Sea Diving & Certification Package',
    description: 'Customizable multi-day scuba diving itineraries, PADI courses, and snorkeling excursions in Hurghada.',
    provider: {
      '@type': 'DiveShop',
      name: 'The Light House Diving Center',
      telephone: '+201036930803',
      url: `https://www.thelighthousee.com/${locale}`,
    },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'EUR',
      lowPrice: '35',
      highPrice: '350',
    },
  };

  return (
    <main className="w-full min-h-screen bg-black text-white pt-32 pb-24 px-4 sm:px-6">
      {/* حقن Schema JSON-LD لمحركات البحث */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Header الرسمي */}
        <div className="text-center space-y-4 max-w-3xl mx-auto print:hidden">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-500/40 text-cyan-400 text-xs font-bold uppercase tracking-widest shadow-md">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            {t('badge')}
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight">
            {t('titleMain')} <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">{t('titleHighlight')}</span>
          </h1>
          <p className="text-zinc-300 text-base md:text-lg leading-relaxed">
            {t('subtitle')}
          </p>

          {errorMessage && (
            <div className="p-4 rounded-2xl bg-red-950/80 border border-red-500/60 text-red-200 text-sm font-medium">
              {errorMessage}
            </div>
          )}
        </div>

        {/* ترويسة خاصة تظهر فقط عند أمر الطباعة */}
        <div className="hidden print:block text-black p-4 border-b border-zinc-300 mb-6">
          <h2 className="text-2xl font-bold">The Light House Diving Center - Official Itinerary Voucher</h2>
          <p className="text-sm text-zinc-600">Hurghada, Red Sea, Egypt • Phone: +20 103 693 0803</p>
        </div>

        {/* 1. بناء باقة الأيام المرنة */}
        <div className="bg-gradient-to-b from-zinc-900/90 to-zinc-950/95 border border-zinc-800 rounded-3xl p-6 lg:p-10 shadow-2xl print:bg-white print:text-black print:border-none print:p-0">
          
          <div className="flex flex-wrap items-center justify-between gap-6 mb-8 pb-6 border-b border-zinc-800 print:hidden">
            <div>
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <span className="text-cyan-400">{t('step1')}</span>
              </h2>
              <p className="text-xs text-zinc-400 mt-1">{t('step1Desc')}</p>
            </div>

            {/* محدد الأيام */}
            <div className="flex items-center gap-2 bg-black/90 p-1.5 rounded-2xl border border-zinc-800">
              {[1, 2, 3, 4].map((num) => (
                <button
                  key={`day-btn-${num}`}
                  type="button"
                  onClick={() => setSelectedDaysCount(num)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                    selectedDaysCount === num
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {num} {num === 1 ? t('day') : t('days')}
                </button>
              ))}
            </div>

            {/* عداد الأفراد */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-3 bg-black/90 px-4 py-2 rounded-2xl border border-zinc-800 text-xs">
                <span className="text-zinc-400">{t('adults')}:</span>
                <button type="button" aria-label="Decrease adults count" onClick={() => setAdults((prev) => Math.max(1, prev - 1))} className="w-6 h-6 rounded bg-zinc-800 hover:bg-zinc-700 text-cyan-400 font-bold">-</button>
                <span className="text-white font-bold text-sm">{adults}</span>
                <button type="button" aria-label="Increase adults count" onClick={() => setAdults((prev) => prev + 1)} className="w-6 h-6 rounded bg-zinc-800 hover:bg-zinc-700 text-cyan-400 font-bold">+</button>
              </div>
              <div className="flex items-center gap-3 bg-black/90 px-4 py-2 rounded-2xl border border-zinc-800 text-xs">
                <span className="text-zinc-400">{t('children')}:</span>
                <button type="button" aria-label="Decrease children count" onClick={() => setChildren((prev) => Math.max(0, prev - 1))} className="w-6 h-6 rounded bg-zinc-800 hover:bg-zinc-700 text-cyan-400 font-bold">-</button>
                <span className="text-white font-bold text-sm">{children}</span>
                <button type="button" aria-label="Increase children count" onClick={() => setChildren((prev) => prev + 1)} className="w-6 h-6 rounded bg-zinc-800 hover:bg-zinc-700 text-cyan-400 font-bold">+</button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* قائمة كروت الأيام */}
            <div className="lg:col-span-2 space-y-5">
              {itinerary.slice(0, selectedDaysCount).map((item, idx) => {
                const currentTrip = OFFICIAL_TRIPS.find((t) => t.id === item.tripId);
                return (
                  <div
                    key={`day-slot-${item.day}`}
                    className="bg-black/70 border border-zinc-800 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-4 hover:border-cyan-500/50 transition-all shadow-md print:border print:border-zinc-300 print:bg-white print:text-black"
                  >
                    <div className="flex items-center justify-between w-full sm:w-auto gap-3">
                      <span className="px-3 py-1 rounded-lg bg-cyan-950/80 border border-cyan-500/30 text-cyan-400 font-mono font-bold text-xs print:text-black print:border-black">
                        Day 0{idx + 1}
                      </span>
                    </div>

                    <div className="relative w-full sm:w-28 h-20 rounded-xl overflow-hidden bg-zinc-900 flex-shrink-0 border border-zinc-800 print:hidden">
                      <Image
                        src={currentTrip?.image || '/diving.webp'}
                        alt={currentTrip?.name || 'Trip'}
                        fill
                        sizes="(max-width: 640px) 100vw, 112px"
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1 w-full space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                        
                        {/* بوكس التاريخ عالي الوضوح */}
                        <div className="flex-1">
                          <label className="block text-[11px] font-semibold text-zinc-300 mb-1 print:text-black">
                            {t('scheduledDate')}:
                          </label>
                          <input
                            type="date"
                            value={item.date}
                            aria-label={`Select date for Day ${idx + 1}`}
                            onChange={(e) => updateDayDate(idx, e.target.value)}
                            style={{ colorScheme: 'dark' }}
                            className="w-full bg-zinc-900 text-white font-medium border border-zinc-700 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-cyan-400 shadow-inner print:bg-white print:text-black print:border-zinc-400"
                          />
                        </div>

                        {/* رابط لمشاهدة تفاصيل الرحلة في الموقع كمرجع */}
                        {currentTrip && (
                          <div className="sm:self-end print:hidden">
                            <Link
                              href={`/${locale}${currentTrip.serviceUrl}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-900/90 hover:bg-cyan-950 text-cyan-400 hover:text-cyan-300 border border-zinc-800 hover:border-cyan-500/40 text-xs font-semibold transition-all whitespace-nowrap"
                            >
                              <span>{t('viewDetails')}</span>
                              <span>↗</span>
                            </Link>
                          </div>
                        )}
                      </div>

                      {/* اختيار الرحلة */}
                      <div>
                        <label className="block text-[11px] font-semibold text-zinc-300 mb-1 print:text-black">
                          {t('selectActivity')}:
                        </label>
                        <select
                          value={item.tripId}
                          aria-label={`Select activity for Day ${idx + 1}`}
                          onChange={(e) => updateDayTrip(idx, e.target.value)}
                          className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2.5 text-sm text-white font-medium focus:outline-none focus:border-cyan-400 transition-colors print:bg-white print:text-black print:border-zinc-400"
                        >
                          {OFFICIAL_TRIPS.map((trip) => (
                            <option key={`trip-opt-${trip.id}`} value={trip.id}>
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

            {/* ملخص الحساب والدفع */}
            <div className="bg-gradient-to-b from-zinc-900/95 to-black border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between shadow-2xl print:bg-white print:text-black print:border-zinc-300">
              <div>
                <h3 className="text-xl font-bold text-white mb-1 print:text-black">{t('summaryTitle')}</h3>
                <p className="text-xs text-zinc-400 mb-6 print:text-zinc-600">{t('summarySubtitle')}</p>

                <div className="bg-zinc-950/80 rounded-2xl p-4 border border-zinc-800 mb-6 space-y-2 print:bg-zinc-100 print:border-zinc-300">
                  <div className="flex justify-between text-xs text-zinc-400 print:text-zinc-700">
                    <span>{t('duration')}:</span>
                    <span className="text-white font-semibold print:text-black">{selectedDaysCount} {t('days')}</span>
                  </div>
                  <div className="flex justify-between text-xs text-zinc-400 print:text-zinc-700">
                    <span>{t('guests')}:</span>
                    <span className="text-white font-semibold print:text-black">{adults} {t('adults')}, {children} {t('children')}</span>
                  </div>
                  <div className="border-t border-zinc-800 pt-3 flex items-baseline justify-between print:border-zinc-300">
                    <span className="text-sm font-bold text-zinc-300 print:text-black">{t('totalCalculation')}:</span>
                    <span className="text-3xl font-black text-cyan-400 print:text-black">€{calculateTotal()}</span>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-zinc-400 mb-6 print:hidden">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={acceptTerms} onChange={(e) => setAcceptTerms(e.target.checked)} className="rounded accent-cyan-500" />
                    <span>{t('acceptTerms')}</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={acceptRefund} onChange={(e) => setAcceptRefund(e.target.checked)} className="rounded accent-cyan-500" />
                    <span>{t('acceptRefund')}</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={saveCard} onChange={(e) => setSaveCard(e.target.checked)} className="rounded accent-cyan-500" />
                    <span>{t('saveCard')}</span>
                  </label>
                </div>
              </div>

              <div className="space-y-3 print:hidden">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="w-full bg-zinc-800 hover:bg-zinc-700 text-zinc-200 hover:text-white font-bold py-3 rounded-xl transition flex items-center justify-center gap-2 text-xs border border-zinc-700"
                >
                  <span>🖨️</span>
                  <span>{t('printItinerary')}</span>
                </button>
                <button
                  type="button"
                  onClick={handleWhatsAppInquiry}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl transition flex items-center justify-center text-sm shadow-lg shadow-emerald-900/30"
                >
                  <span>{t('whatsappInquiry')}</span>
                </button>
                <button
                  type="button"
                  disabled={loading}
                  onClick={onPackagePay}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-black py-4 rounded-xl transition flex items-center justify-center text-sm shadow-lg shadow-cyan-500/30 disabled:opacity-50"
                >
                  <span>{loading ? t('connectingGateway') : t('payPackage')}</span>
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* 2. استعراض الرحلات الرسمية للويب سايت مع الروابط المباشرة */}
        <div className="space-y-6 print:hidden">
          <div className="border-b border-zinc-800 pb-4">
            <h3 className="text-2xl font-bold text-white">{t('exploreTitle')}</h3>
            <p className="text-xs text-zinc-400 mt-1">{t('exploreSubtitle')}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {OFFICIAL_TRIPS.slice(0, 4).map((trip) => (
              <div
                key={`explore-card-${trip.id}`}
                className="bg-zinc-950 border border-zinc-800 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-40 w-full bg-zinc-900">
                    <Image
                      src={trip.image}
                      alt={trip.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 300px"
                      className="object-cover"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/80 backdrop-blur-md text-[10px] font-bold text-cyan-400 border border-cyan-500/30">
                      {trip.badge}
                    </span>
                  </div>
                  <div className="p-4">
                    <span className="text-cyan-400 font-bold text-base">€{trip.price}</span>
                    <h4 className="text-sm font-bold text-white mt-1 line-clamp-1">{trip.name}</h4>
                  </div>
                </div>

                <div className="p-4 pt-0">
                  <Link
                    href={`/${locale}${trip.serviceUrl}`}
                    className="block text-center py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 text-xs font-semibold transition-all"
                  >
                    {t('readFullSpecs')}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. كارت الديبوزيت السريع */}
        <div className="bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 border border-cyan-500/30 rounded-3xl p-6 lg:p-10 shadow-2xl print:hidden">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-zinc-800">
            <div>
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <span className="text-cyan-400">{t('step2')}</span>
              </h3>
              <p className="text-xs text-zinc-400 mt-1">{t('step2Desc')}</p>
            </div>

            <div className="flex items-center gap-3 bg-black/60 px-4 py-2 rounded-2xl border border-zinc-800">
              <span className="text-[11px] text-zinc-500 font-mono">QNB MPGS:</span>
              <span className="px-2 py-0.5 bg-zinc-900 border border-zinc-700 rounded text-xs font-bold text-white">VISA</span>
              <span className="px-2 py-0.5 bg-zinc-900 border border-zinc-700 rounded text-xs font-bold text-white">MasterCard</span>
              <span className="px-2 py-0.5 bg-zinc-900 border border-zinc-700 rounded text-xs font-bold text-emerald-400">Meeza</span>
            </div>
          </div>

          <form onSubmit={onDepositSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                required
                placeholder={t('guestName')}
                aria-label={t('guestName')}
                value={depositData.fullName}
                onChange={(e) => setDepositData({ ...depositData, fullName: e.target.value })}
                className="w-full bg-black/80 border border-zinc-800 rounded-xl px-4 py-3 text-white text-sm focus:border-cyan-500 focus:outline-none"
              />
              <input
                type="email"
                required
                placeholder={t('emailReceipt')}
                aria-label={t('emailReceipt')}
                value={depositData.email}
                onChange={(e) => setDepositData({ ...depositData, email: e.target.value })}
                className="w-full bg-black/80 border border-zinc-800 rounded-xl px-4 py-3 text-white text-sm focus:border-cyan-500 focus:outline-none"
              />
              <input
                type="tel"
                required
                placeholder={t('phone')}
                aria-label={t('phone')}
                value={depositData.phone}
                onChange={(e) => setDepositData({ ...depositData, phone: e.target.value })}
                className="w-full bg-black/80 border border-zinc-800 rounded-xl px-4 py-3 text-white text-sm focus:border-cyan-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder={t('ticketNumber')}
                aria-label={t('ticketNumber')}
                value={depositData.ticketNumber}
                onChange={(e) => setDepositData({ ...depositData, ticketNumber: e.target.value })}
                className="w-full bg-black/80 border border-zinc-800 rounded-xl px-4 py-3 text-white text-sm focus:border-cyan-500 focus:outline-none"
              />
              <input
                type="text"
                required
                placeholder={t('paymentReason')}
                aria-label={t('paymentReason')}
                value={depositData.purpose}
                onChange={(e) => setDepositData({ ...depositData, purpose: e.target.value })}
                className="md:col-span-2 w-full bg-black/80 border border-zinc-800 rounded-xl px-4 py-3 text-white text-sm focus:border-cyan-500 focus:outline-none"
              />
            </div>

            <div className="bg-black/60 border border-zinc-800/80 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                <span className="text-xs text-zinc-400 mr-2">Presets:</span>
                {['35', '50', '60', '100'].map((preset) => (
                  <button
                    key={`preset-val-${preset}`}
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
                  {t('payDeposit')}
                </button>
              </div>
            </div>
          </form>
        </div>

      </div>
    </main>
  );
}

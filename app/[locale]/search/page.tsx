'use client';

import { useState, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface OfficialTrip {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly price: number;
  readonly image: string;
  readonly serviceUrl: string;
  readonly badge: string;
}

// قائمة الـ 36 خدمة ورحلة الرسمية لمركز ذا لايت هاوس
const ALL_36_TRIPS: readonly OfficialTrip[] = [
  // --- قسم Daily Diving & Shore Dives (8 رحلات) ---
  { id: 'daily-boat-2dives', name: 'Daily Boat Diving (2 Dives + Lunch & Drinks)', category: 'Daily Diving', price: 60, image: '/cruises.webp', serviceUrl: '/services/daily-diving', badge: 'Daily Boat' },
  { id: 'daily-boat-1dive', name: 'Daily Boat Single Dive + Lunch', category: 'Daily Diving', price: 45, image: '/cruises.webp', serviceUrl: '/services/daily-diving', badge: 'Daily Boat' },
  { id: 'house-reef-guided', name: 'House Reef Guided Dive', category: 'Daily Diving', price: 40, image: '/diving.webp', serviceUrl: '/services/daily-diving', badge: 'House Reef' },
  { id: 'house-reef-check', name: 'House Reef Check Dive / Scuba Review', category: 'Daily Diving', price: 45, image: '/diving.webp', serviceUrl: '/services/daily-diving', badge: 'House Reef' },
  { id: 'intro-dive-boat', name: 'Introductory Dive (Try Dive) on Boat', category: 'Daily Diving', price: 55, image: '/diving.webp', serviceUrl: '/services/daily-diving', badge: 'Try Dive' },
  { id: 'intro-dive-beach', name: 'Introductory Dive (Try Dive) from Beach', category: 'Daily Diving', price: 40, image: '/diving.webp', serviceUrl: '/services/daily-diving', badge: 'Try Dive' },
  { id: 'night-dive-shore', name: 'Night Shore Dive (Torch & Guide)', category: 'Daily Diving', price: 50, image: '/diving.webp', serviceUrl: '/services/daily-diving', badge: 'Night Dive' },
  { id: 'private-guide-day', name: 'Private Dive Guide (Per Day)', category: 'Daily Diving', price: 40, image: '/diving.webp', serviceUrl: '/services/daily-diving', badge: 'VIP Service' },

  // --- قسم PADI Diving Courses (10 كورسات) ---
  { id: 'padi-discover-scuba', name: 'PADI Discover Scuba Diving (DSD)', category: 'PADI Courses', price: 80, image: '/divingcourses.webp', serviceUrl: '/services/courses', badge: 'Beginner' },
  { id: 'padi-scuba-diver', name: 'PADI Scuba Diver Course', category: 'PADI Courses', price: 220, image: '/divingcourses.webp', serviceUrl: '/services/courses', badge: 'Certification' },
  { id: 'padi-open-water', name: 'PADI Open Water Diver Course', category: 'PADI Courses', price: 320, image: '/divingcourses.webp', serviceUrl: '/services/courses', badge: 'Core Course' },
  { id: 'padi-ow-referral', name: 'PADI Open Water Referral (4 Dives)', category: 'PADI Courses', price: 200, image: '/divingcourses.webp', serviceUrl: '/services/courses', badge: 'Referral' },
  { id: 'padi-adventure-diver', name: 'PADI Adventure Diver (3 Dives)', category: 'PADI Courses', price: 180, image: '/divingcourses.webp', serviceUrl: '/services/courses', badge: 'Intermediate' },
  { id: 'padi-advanced-ow', name: 'PADI Advanced Open Water Course', category: 'PADI Courses', price: 260, image: '/divingcourses.webp', serviceUrl: '/services/courses', badge: 'Advanced' },
  { id: 'padi-efr-first-aid', name: 'PADI Emergency First Response (EFR)', category: 'PADI Courses', price: 120, image: '/divingcourses.webp', serviceUrl: '/services/courses', badge: 'First Aid' },
  { id: 'padi-rescue-diver', name: 'PADI Rescue Diver Course', category: 'PADI Courses', price: 350, image: '/divingcourses.webp', serviceUrl: '/services/courses', badge: 'Rescue' },
  { id: 'padi-master-scuba', name: 'PADI Master Scuba Diver Rating', category: 'PADI Courses', price: 450, image: '/divingcourses.webp', serviceUrl: '/services/courses', badge: 'Elite' },
  { id: 'padi-divemaster', name: 'PADI Divemaster Professional Course', category: 'PADI Courses', price: 750, image: '/divingcourses.webp', serviceUrl: '/services/courses', badge: 'Pro Course' },

  // --- قسم PADI Specialties & Wrecks (10 تخصصات) ---
  { id: 'spec-salem-express', name: 'Salem Express Wreck Special Dive Trip', category: 'Specialties & Wrecks', price: 180, image: '/diving.webp', serviceUrl: '/services/daily-diving', badge: 'Historic Wreck' },
  { id: 'spec-el-mina-wreck', name: 'El Mina Harbour Wreck Dive Trip', category: 'Specialties & Wrecks', price: 75, image: '/diving.webp', serviceUrl: '/services/daily-diving', badge: 'Wreck Dive' },
  { id: 'spec-nitrox-course', name: 'PADI Enriched Air (Nitrox) Specialty', category: 'Specialties & Wrecks', price: 110, image: '/divingcourses.webp', serviceUrl: '/services/courses', badge: 'Specialty' },
  { id: 'spec-deep-diver', name: 'PADI Deep Diver Specialty (40m)', category: 'Specialties & Wrecks', price: 200, image: '/divingcourses.webp', serviceUrl: '/services/courses', badge: 'Specialty' },
  { id: 'spec-wreck-diver', name: 'PADI Wreck Diver Specialty Course', category: 'Specialties & Wrecks', price: 220, image: '/divingcourses.webp', serviceUrl: '/services/courses', badge: 'Specialty' },
  { id: 'spec-peak-buoyancy', name: 'PADI Peak Performance Buoyancy', category: 'Specialties & Wrecks', price: 130, image: '/divingcourses.webp', serviceUrl: '/services/courses', badge: 'Specialty' },
  { id: 'spec-underwater-photo', name: 'PADI Digital Underwater Photography', category: 'Specialties & Wrecks', price: 160, image: '/divingcourses.webp', serviceUrl: '/services/courses', badge: 'Specialty' },
  { id: 'spec-underwater-nav', name: 'PADI Underwater Navigator Specialty', category: 'Specialties & Wrecks', price: 140, image: '/divingcourses.webp', serviceUrl: '/services/courses', badge: 'Specialty' },
  { id: 'spec-search-recovery', name: 'PADI Search and Recovery Specialty', category: 'Specialties & Wrecks', price: 190, image: '/divingcourses.webp', serviceUrl: '/services/courses', badge: 'Specialty' },
  { id: 'spec-sidemount-diver', name: 'PADI Sidemount Diver Specialty', category: 'Specialties & Wrecks', price: 280, image: '/divingcourses.webp', serviceUrl: '/services/courses', badge: 'Specialty' },

  // --- قسم Boat Trips & Snorkeling (8 رحلات) ---
  { id: 'trip-giftun-island', name: 'Giftun Island Snorkeling Full Day', category: 'Boat Trips & Snorkeling', price: 35, image: '/cruises.webp', serviceUrl: '/services/boat-trips', badge: 'Island Trip' },
  { id: 'trip-orange-bay', name: 'Orange Bay Island Sea Excursion', category: 'Boat Trips & Snorkeling', price: 40, image: '/cruises.webp', serviceUrl: '/services/boat-trips', badge: 'Island Trip' },
  { id: 'trip-paradise-island', name: 'Paradise Island Relax Trip & Lunch', category: 'Boat Trips & Snorkeling', price: 45, image: '/cruises.webp', serviceUrl: '/services/boat-trips', badge: 'Island Trip' },
  { id: 'trip-dolphin-house', name: 'Dolphin House Snorkeling Safari', category: 'Boat Trips & Snorkeling', price: 45, image: '/cruises.webp', serviceUrl: '/services/boat-trips', badge: 'Dolphins' },
  { id: 'trip-snorkeling-non-diver', name: 'Non-Diver Snorkeling on Diving Boat', category: 'Boat Trips & Snorkeling', price: 30, image: '/cruises.webp', serviceUrl: '/services/boat-trips', badge: 'Boat Snorkel' },
  { id: 'trip-house-reef-snorkel', name: 'House Reef Guided Snorkeling Tour', category: 'Boat Trips & Snorkeling', price: 20, image: '/diving.webp', serviceUrl: '/services/boat-trips', badge: 'Shore Snorkel' },
  { id: 'trip-sunset-boat-cruise', name: 'Red Sea Sunset Yacht Cruise', category: 'Boat Trips & Snorkeling', price: 35, image: '/cruises.webp', serviceUrl: '/services/boat-trips', badge: 'Sunset Cruise' },
  { id: 'trip-full-gear-rental', name: 'Full Diving Equipment Rental Day', category: 'Boat Trips & Snorkeling', price: 25, image: '/diving.webp', serviceUrl: '/services/daily-diving', badge: 'Equipment' },
];

export default function PlanAndPayPage({ params }: { params: Promise<{ locale: string }> }) {
  const resolvedParams = use(params);
  const locale = resolvedParams.locale;

  // 1. الديفولت أصبح يوم واحد فقط
  const [selectedDaysCount, setSelectedDaysCount] = useState<number>(1);
  const [itinerary, setItinerary] = useState([
    { day: 1, date: '', tripId: 'daily-boat-2dives' },
    { day: 2, date: '', tripId: 'house-reef-guided' },
    { day: 3, date: '', tripId: 'spec-salem-express' },
    { day: 4, date: '', tripId: 'trip-giftun-island' },
  ]);

  const [adults, setAdults] = useState<number>(1);
  const [children, setChildren] = useState<number>(0);

  // موافقات خاصة بسيكشن باقة الغوص فقط
  const [packageTerms, setPackageTerms] = useState(false);
  const [packageRefund, setPackageRefund] = useState(false);
  const [packageSaveCard, setPackageSaveCard] = useState(false);
  const [packageGuestName, setPackageGuestName] = useState('');
  const [packageGuestEmail, setPackageGuestEmail] = useState('');
  const [packageGuestPhone, setPackageGuestPhone] = useState('');
  const [packageError, setPackageError] = useState<string | null>(null);
  const [packageLoading, setPackageLoading] = useState(false);

  // 2. سيكشن الديبوزيت السريع المستقل تماماً
  const [depositData, setDepositData] = useState({
    fullName: '',
    email: '',
    phone: '',
    ticketNumber: '',
    purpose: '',
    amount: '50',
  });
  const [depositTerms, setDepositTerms] = useState(false);
  const [depositRefund, setDepositRefund] = useState(false);
  const [depositSaveCard, setDepositSaveCard] = useState(false);
  const [depositError, setDepositError] = useState<string | null>(null);
  const [depositLoading, setDepositLoading] = useState(false);

  const calculateTotal = (): number => {
    let total = 0;
    for (let i = 0; i < selectedDaysCount; i += 1) {
      const current = itinerary[i];
      if (!current) continue;
      const trip = ALL_36_TRIPS.find((t) => t.id === current.tripId);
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

  // تفاصيل رسالة الواتساب الدقيقة والشاملة لكل اختيارات العميل
  const handleWhatsAppInquiry = (): void => {
    let msg = `*New Booking Request - The Light House Diving Center*%0A`;
    msg += `---------------------------------------%0A`;
    msg += `• *Selected Plan:* ${selectedDaysCount} ${selectedDaysCount === 1 ? 'Day' : 'Days'}%0A`;
    msg += `• *Guests:* ${adults} Adult(s), ${children} Child(ren)%0A`;
    msg += `---------------------------------------%0A`;
    msg += `*Detailed Schedule:*%0A`;

    for (let i = 0; i < selectedDaysCount; i += 1) {
      const item = itinerary[i];
      if (!item) continue;
      const trip = ALL_36_TRIPS.find((t) => t.id === item.tripId);
      const tripCost = trip ? (trip.price * adults + trip.price * 0.5 * children) : 0;
      msg += `*Day 0${i + 1}* [Date: ${item.date ? item.date : 'Not Chosen Yet'}]:%0A`;
      msg += `  - Trip: ${trip?.name ?? 'Selected Dive'}%0A`;
      msg += `  - Price: €${trip?.price ?? 0} / person (Day Total: €${tripCost})%0A`;
    }

    msg += `---------------------------------------%0A`;
    msg += `*Estimated Grand Total:* €${calculateTotal()}%0A`;
    if (packageGuestName) msg += `• *Guest Name:* ${packageGuestName}%0A`;
    if (packageGuestPhone) msg += `• *Contact:* ${packageGuestPhone}%0A`;
    msg += `Please confirm availability for the selected dates.`;

    window.open(`https://wa.me/201036930803?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  // وظيفة التحويل المباشر لبوابة QNB MPGS
  const executePaymentGateway = async (
    amount: number,
    description: string,
    customerName: string,
    customerEmail: string,
    customerPhone: string,
    saveCard: boolean,
    ticketNumber?: string
  ): Promise<string | null> => {
    const res = await fetch('/api/create-payment-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        amount,
        currency: 'EUR',
        description,
        ticketNumber: ticketNumber || `LHD-${Date.now().toString().slice(-4)}`,
        saveCard,
        customerName: customerName || 'Diver Guest',
        customerEmail: customerEmail || 'booking@thelighthousee.com',
        customerPhone: customerPhone || '+201036930803',
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      throw new Error(`Gateway returned status ${res.status}: ${errText}`);
    }

    const data = await res.json();
    const targetUrl = data?.checkoutUrl || data?.redirectUrl || data?.url;

    if (targetUrl && typeof window !== 'undefined') {
      window.location.assign(targetUrl);
      return targetUrl;
    }

    return null;
  };

  // دفع الباقة الأولى
  const onPackagePay = async (): Promise<void> => {
    setPackageError(null);

    if (!packageTerms || !packageRefund) {
      setPackageError('Please accept the Terms & Conditions and Refund Policy for this package.');
      return;
    }

    const total = calculateTotal();
    if (!total || total <= 0) {
      setPackageError('Please select valid diving services.');
      return;
    }

    setPackageLoading(true);
    try {
      const redirected = await executePaymentGateway(
        total,
        `${selectedDaysCount}-Day Diving Package (${adults} Adults, ${children} Children)`,
        packageGuestName,
        packageGuestEmail,
        packageGuestPhone,
        packageSaveCard,
        `PKG-${Date.now().toString().slice(-4)}`
      );

      if (!redirected) {
        setPackageError('QNB payment session was created, but no checkout redirect URL was provided.');
      }
    } catch (err: unknown) {
      console.error('Package Payment error:', err);
      setPackageError('Could not connect to QNB payment gateway. Please verify your connection or contact center.');
    } finally {
      setPackageLoading(false);
    }
  };

  // دفع الديبوزيت السريع المنفصل
  const onDepositSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setDepositError(null);

    if (!depositTerms || !depositRefund) {
      setDepositError('Please accept the Terms & Conditions and Refund Policy for this deposit.');
      return;
    }

    const amount = Number(depositData.amount);
    if (!amount || amount <= 0) {
      setDepositError('Please provide a valid deposit amount.');
      return;
    }

    setDepositLoading(true);
    try {
      const redirected = await executePaymentGateway(
        amount,
        depositData.purpose || 'Direct Dive Center Deposit Payment',
        depositData.fullName,
        depositData.email,
        depositData.phone,
        depositSaveCard,
        depositData.ticketNumber || `DEP-${Date.now().toString().slice(-4)}`
      );

      if (!redirected) {
        setDepositError('Payment session created, but redirection failed.');
      }
    } catch (err: unknown) {
      console.error('Deposit Payment error:', err);
      setDepositError('Payment gateway connection failed. Please contact center support.');
    } finally {
      setDepositLoading(false);
    }
  };

  return (
    <main className="w-full min-h-screen bg-[#07090e] text-white pt-32 pb-28 px-4 sm:px-6 antialiased">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* هيدر الصفحة */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-400 text-xs font-bold uppercase tracking-wider backdrop-blur-md shadow-[0_0_20px_rgba(6,182,212,0.15)]">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            The Light House Diving Center • Direct Booking & Pay
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight">
            Plan <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">& Pay</span>
          </h1>
          <p className="text-zinc-300 text-sm md:text-base font-normal leading-relaxed">
            Customize your Red Sea diving schedule with real-time calculations, or settle your reservation deposit instantly via QNB MPGS online gateway.
          </p>
        </div>

        {/* ======================================================== */}
        {/* 1. سيكشن باقة الغوص المرنة (مستقل تماماً بكل بياناته وشروطه) */}
        {/* ======================================================== */}
        <div className="bg-[#0b0f19] border border-zinc-800 rounded-3xl p-6 lg:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.8)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

          <div className="flex flex-wrap items-center justify-between gap-6 mb-8 pb-6 border-b border-zinc-800">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2.5">
                <span className="px-2.5 py-0.5 rounded-lg bg-cyan-500/10 text-cyan-400 text-sm font-mono border border-cyan-500/30">01</span>
                Custom Diving Itinerary (36 Official Activities)
              </h2>
              <p className="text-xs text-zinc-400 mt-1">Select your duration and choose daily boat trips, courses, or wrecks.</p>
            </div>

            {/* محدد الأيام - الافتراضي 1 Day */}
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

          {packageError && (
            <div className="mb-6 p-4 rounded-xl bg-red-950/80 border border-red-500/80 text-red-200 text-xs sm:text-sm font-semibold">
              {packageError}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* قائمة كروت الأيام */}
            <div className="lg:col-span-2 space-y-4">
              {itinerary.slice(0, selectedDaysCount).map((item, idx) => {
                const currentTrip = ALL_36_TRIPS.find((t) => t.id === item.tripId);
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
                        
                        {/* بوكس التاريخ بوضوح تام */}
                        <div className="flex-1">
                          <label className="block text-[11px] font-semibold text-zinc-300 mb-1">
                            Scheduled Date:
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

                        {/* زر الانتقال المباشر للموقع لمشاهدة تفاصيل الرحلة في صفحة السيرفس */}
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

                      {/* سيلكت الـ 36 رحلة مقسمة بالأقسام */}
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
                          <optgroup label="🚤 Daily Boat & Shore Diving">
                            {ALL_36_TRIPS.filter((t) => t.category === 'Daily Diving').map((trip) => (
                              <option key={trip.id} value={trip.id} className="bg-zinc-950 text-white">
                                {trip.name} — €{trip.price}
                              </option>
                            ))}
                          </optgroup>

                          <optgroup label="🎓 PADI Diving Courses">
                            {ALL_36_TRIPS.filter((t) => t.category === 'PADI Courses').map((trip) => (
                              <option key={trip.id} value={trip.id} className="bg-zinc-950 text-white">
                                {trip.name} — €{trip.price}
                              </option>
                            ))}
                          </optgroup>

                          <optgroup label="⚓ Specialties & Historic Wrecks">
                            {ALL_36_TRIPS.filter((t) => t.category === 'Specialties & Wrecks').map((trip) => (
                              <option key={trip.id} value={trip.id} className="bg-zinc-950 text-white">
                                {trip.name} — €{trip.price}
                              </option>
                            ))}
                          </optgroup>

                          <optgroup label="🏝️ Islands & Snorkeling Excursions">
                            {ALL_36_TRIPS.filter((t) => t.category === 'Boat Trips & Snorkeling').map((trip) => (
                              <option key={trip.id} value={trip.id} className="bg-zinc-950 text-white">
                                {trip.name} — €{trip.price}
                              </option>
                            ))}
                          </optgroup>
                        </select>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ملخص الحساب والدفع للباقة الأولى فقط */}
            <div className="bg-gradient-to-b from-black via-zinc-950 to-black border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between shadow-2xl relative">
              <div>
                <h3 className="text-lg font-black text-white mb-1">Package Summary</h3>
                <p className="text-xs text-zinc-400 mb-5">{selectedDaysCount} Days Plan • Live Price</p>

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

                {/* بيانات اختيارية للعميل في الباقة */}
                <div className="space-y-2 mb-4">
                  <input
                    type="text"
                    placeholder="Your Name (Optional)"
                    value={packageGuestName}
                    onChange={(e) => setPackageGuestName(e.target.value)}
                    className="w-full bg-[#131926] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                  />
                  <input
                    type="email"
                    placeholder="Your Email (Optional)"
                    value={packageGuestEmail}
                    onChange={(e) => setPackageGuestEmail(e.target.value)}
                    className="w-full bg-[#131926] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                  />
                  <input
                    type="tel"
                    placeholder="Your WhatsApp (Optional)"
                    value={packageGuestPhone}
                    onChange={(e) => setPackageGuestPhone(e.target.value)}
                    className="w-full bg-[#131926] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-500"
                  />
                </div>

                {/* سياسات الخصوصية والاسترجاع الخاصة بسيكشن الباقة */}
                <div className="space-y-2.5 text-xs text-zinc-400 mb-6">
                  <label className="flex items-start gap-2.5 cursor-pointer hover:text-zinc-300 transition-colors">
                    <input type="checkbox" checked={packageTerms} onChange={(e) => setPackageTerms(e.target.checked)} className="rounded accent-cyan-500 mt-0.5" />
                    <span>
                      I agree to the{' '}
                      <Link href={`/${locale}/terms`} target="_blank" className="text-cyan-400 underline hover:text-cyan-300">
                        Terms & Conditions
                      </Link>
                    </span>
                  </label>
                  <label className="flex items-start gap-2.5 cursor-pointer hover:text-zinc-300 transition-colors">
                    <input type="checkbox" checked={packageRefund} onChange={(e) => setPackageRefund(e.target.checked)} className="rounded accent-cyan-500 mt-0.5" />
                    <span>
                      I acknowledge the{' '}
                      <Link href={`/${locale}/privacy-policy`} target="_blank" className="text-cyan-400 underline hover:text-cyan-300">
                        Refund & Privacy Policy
                      </Link>
                    </span>
                  </label>
                  <label className="flex items-start gap-2.5 cursor-pointer hover:text-zinc-300 transition-colors">
                    <input type="checkbox" checked={packageSaveCard} onChange={(e) => setPackageSaveCard(e.target.checked)} className="rounded accent-cyan-500 mt-0.5" />
                    <span>Save card securely for this booking</span>
                  </label>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={handleWhatsAppInquiry}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl transition flex items-center justify-center gap-2 text-xs sm:text-sm shadow-lg shadow-emerald-950/40"
                >
                  <span>💬 WhatsApp Detailed Inquiry</span>
                </button>
                <button
                  type="button"
                  disabled={packageLoading}
                  onClick={() => { void onPackagePay(); }}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-black py-4 rounded-xl transition flex items-center justify-center text-xs sm:text-sm shadow-lg shadow-cyan-500/25 disabled:opacity-50"
                >
                  <span>{packageLoading ? 'Connecting to QNB Gateway...' : 'Pay Package Online With Card'}</span>
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* ======================================================== */}
        {/* 2. سيكشن الديبوزيت السريع (مستقل 100% بشروطه وفورمه الخاص) */}
        {/* ======================================================== */}
        <div className="bg-gradient-to-br from-[#0c101c] via-[#080b13] to-[#04060a] border border-cyan-500/30 rounded-3xl p-6 lg:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.9)] relative overflow-hidden">
          
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-zinc-800">
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2.5">
                <span className="px-2.5 py-0.5 rounded-lg bg-cyan-500/10 text-cyan-400 text-sm font-mono border border-cyan-500/30">02</span>
                Quick Booking Deposit & Direct Card Payment
              </h3>
              <p className="text-xs text-zinc-400 mt-1">Settle a specific reservation deposit, ticket balance, or private excursion directly.</p>
            </div>

            {/* شعارات الدفع الرسمية الحقيقية */}
            <div className="flex items-center gap-3 bg-black/90 px-4 py-2 rounded-2xl border border-zinc-800">
              <span className="text-[11px] text-zinc-400 font-mono uppercase tracking-wider">Secured By:</span>
              <div className="flex items-center gap-2.5">
                <div className="bg-white px-2 py-0.5 rounded flex items-center justify-center h-6 w-11 shadow-sm">
                  <span className="text-[12px] font-black italic tracking-tighter text-[#1a1f71]">VISA</span>
                </div>
                <div className="bg-zinc-900 border border-zinc-700 px-2 py-0.5 rounded flex items-center justify-center h-6 w-11 shadow-sm">
                  <span className="text-[10px] font-bold text-[#eb001b]">MC</span>
                </div>
                <div className="bg-zinc-900 border border-zinc-700 px-2 py-0.5 rounded flex items-center justify-center h-6 w-11 shadow-sm">
                  <span className="text-[10px] font-bold text-emerald-400">Meeza</span>
                </div>
                <div className="bg-[#003a70] px-2 py-0.5 rounded flex items-center justify-center h-6 w-11 shadow-sm">
                  <span className="text-[10px] font-bold text-white">QNB</span>
                </div>
              </div>
            </div>
          </div>

          {depositError && (
            <div className="mb-6 p-4 rounded-xl bg-red-950/80 border border-red-500/80 text-red-200 text-xs sm:text-sm font-semibold">
              {depositError}
            </div>
          )}

          <form onSubmit={(e) => { void onDepositSubmit(e); }} className="space-y-6">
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
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">WhatsApp / Phone</label>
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
                  placeholder="e.g. 50% Deposit for Salem Express wreck dive and Nitrox specialty"
                  aria-label="Payment Purpose"
                  value={depositData.purpose}
                  onChange={(e) => setDepositData({ ...depositData, purpose: e.target.value })}
                  className="w-full bg-[#131926] border border-zinc-700 rounded-xl px-4 py-3 text-white text-sm focus:border-cyan-400 focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* سياسات وشروط مستقلة تماماً خاصة بسيكشن الديبوزيت */}
            <div className="bg-[#10141f] border border-zinc-800 rounded-2xl p-4 space-y-2.5 text-xs text-zinc-400">
              <label className="flex items-start gap-2.5 cursor-pointer hover:text-zinc-300 transition-colors">
                <input type="checkbox" checked={depositTerms} onChange={(e) => setDepositTerms(e.target.checked)} className="rounded accent-cyan-500 mt-0.5" />
                <span>
                  I accept the{' '}
                  <Link href={`/${locale}/terms`} target="_blank" className="text-cyan-400 underline hover:text-cyan-300">
                    Terms & Conditions
                  </Link>{' '}
                  for this direct deposit payment.
                </span>
              </label>
              <label className="flex items-start gap-2.5 cursor-pointer hover:text-zinc-300 transition-colors">
                <input type="checkbox" checked={depositRefund} onChange={(e) => setDepositRefund(e.target.checked)} className="rounded accent-cyan-500 mt-0.5" />
                <span>
                  I acknowledge the{' '}
                  <Link href={`/${locale}/privacy-policy`} target="_blank" className="text-cyan-400 underline hover:text-cyan-300">
                    Cancellation & Refund Policy
                  </Link>.
                </span>
              </label>
              <label className="flex items-start gap-2.5 cursor-pointer hover:text-zinc-300 transition-colors">
                <input type="checkbox" checked={depositSaveCard} onChange={(e) => setDepositSaveCard(e.target.checked)} className="rounded accent-cyan-500 mt-0.5" />
                <span>Save card securely for this deposit transaction.</span>
              </label>
            </div>

            {/* أزرار مبالغ سريعة وإدخال المبلغ الفعلي */}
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
                  disabled={depositLoading}
                  className="px-8 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-black rounded-xl transition shadow-[0_0_25px_rgba(6,182,212,0.3)] disabled:opacity-50 whitespace-nowrap text-sm"
                >
                  {depositLoading ? 'Connecting to QNB...' : 'Pay Deposit Directly'}
                </button>
              </div>
            </div>
          </form>
        </div>

      </div>
    </main>
  );
}

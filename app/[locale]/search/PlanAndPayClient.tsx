'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export interface SanityTrip {
  slug: string;
  title: string;
  desc: string;
  price: number;
  img: string;
  category: string;
}

type SupportedLang = 'en' | 'de' | 'fr' | 'pl';

interface LocaleCopy {
  badge: string;
  titleStart: string;
  titleHighlight: string;
  subtitle: string;
  sec1Title: string;
  sec1Sub: string;
  day: string;
  days: string;
  dayPrefix: string;
  adults: string;
  children: string;
  dateLabel: string;
  activityLabel: string;
  addSameDayTrip: string;
  removeTrip: string;
  viewTrip: string;
  perPerson: string;
  summaryTitle: string;
  summarySub: string;
  duration: string;
  guests: string;
  total: string;
  egpNote: string;
  namePh: string;
  emailPh: string;
  phonePh: string;
  agreeTerms: string;
  termsLink: string;
  agreePrivacy: string;
  privacyLink: string;
  whatsappBtn: string;
  payPackageBtn: string;
  connecting: string;
  errTerms: string;
  errAmount: string;
  errContact: string;
  noTrips: string;
  sec2Title: string;
  sec2Sub: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  ticketRef: string;
  purpose: string;
  purposePh: string;
  quickPresets: string;
  payDepositBtn: string;
  catLabels: Record<string, string>;
}

const UI_TEXT: Record<SupportedLang, LocaleCopy> = {
  en: {
    badge: 'The Light House Diving Center • Direct Booking & Pay',
    titleStart: 'Plan',
    titleHighlight: '& Pay',
    subtitle: 'Build your custom Red Sea itinerary with live prices synced directly from our center, or pay a reservation deposit securely via QNB Network.',
    sec1Title: 'Custom Diving & Sea Itinerary',
    sec1Sub: 'Live trips, courses & prices — click any activity to view its full page.',
    day: 'Day', days: 'Days', dayPrefix: 'Day', adults: 'Adults', children: 'Children',
    dateLabel: 'Preferred Date', activityLabel: 'Select Trip / Course',
    addSameDayTrip: '+ Add Another Activity on Same Day', removeTrip: 'Remove',
    viewTrip: 'View Trip Details', perPerson: '/ person',
    summaryTitle: 'Package Summary', summarySub: 'Live Calculation', duration: 'Duration', guests: 'Guests', total: 'Total',
    egpNote: "Settled in EGP at the live exchange rate on QNB's gateway.",
    namePh: 'Your Full Name *', emailPh: 'Your Email *', phonePh: 'Your WhatsApp / Phone *',
    agreeTerms: 'I agree to the', termsLink: 'Terms & Conditions', agreePrivacy: 'I acknowledge the', privacyLink: 'Refund & Privacy Policy',
    whatsappBtn: 'WhatsApp Detailed Inquiry', payPackageBtn: 'Pay Package Online', connecting: 'Connecting to QNB...',
    errTerms: 'Please accept the Terms & Conditions and Privacy Policy first.', errAmount: 'Please enter a valid amount.',
    errContact: 'Please enter your Name and WhatsApp or Email so we can confirm your booking.',
    noTrips: 'No priced activities are currently available.',
    sec2Title: 'Quick Deposit & Direct Card Payment', sec2Sub: 'Settle a reservation deposit, ticket balance, or private excursion directly.',
    guestName: 'Guest Full Name', guestEmail: 'Email (For Receipt)', guestPhone: 'WhatsApp / Phone',
    ticketRef: 'Ticket / Ref (Optional)', purpose: 'Payment Purpose / Notes', purposePh: 'e.g. Deposit for Open Water Course or Boat Trip',
    quickPresets: 'Quick Amounts:', payDepositBtn: 'Pay Deposit Now',
    catLabels: { courses: 'PADI Diving Courses', diving: 'Daily Diving & Wrecks', boat: 'Boat Trips & Snorkeling', safari: 'Desert & Sea Safari', other: 'Excursions & Services' },
  },
  de: {
    badge: 'The Light House Tauchzentrum • Direktbuchung & Zahlung',
    titleStart: 'Planen',
    titleHighlight: '& Zahlen',
    subtitle: 'Stellen Sie Ihr persönliches Rotes-Meer-Programm mit Live-Preisen zusammen oder zahlen Sie Ihre Anzahlung sicher über QNB.',
    sec1Title: 'Individueller Tauch- & Ausflugsplan',
    sec1Sub: 'Aktuelle Touren, Kurse & Preise — klicken Sie auf Details für die vollständige Seite.',
    day: 'Tag', days: 'Tage', dayPrefix: 'Tag', adults: 'Erwachsene', children: 'Kinder',
    dateLabel: 'Wunschdatum', activityLabel: 'Tour / Kurs auswählen',
    addSameDayTrip: '+ Weitere Aktivität am selben Tag', removeTrip: 'Entfernen',
    viewTrip: 'Tour-Details ansehen', perPerson: '/ Person',
    summaryTitle: 'Paket-Übersicht', summarySub: 'Live-Preisberechnung', duration: 'Dauer', guests: 'Gäste', total: 'Gesamtbetrag',
    egpNote: 'Abrechnung sicher in EGP zum aktuellen Wechselkurs über QNB.',
    namePh: 'Ihr Name *', emailPh: 'Ihre E-Mail *', phonePh: 'Ihre WhatsApp-Nummer *',
    agreeTerms: 'Ich akzeptiere die', termsLink: 'AGB & Stornierungsbedingungen', agreePrivacy: 'Ich akzeptiere die', privacyLink: 'Datenschutzerklärung',
    whatsappBtn: 'Anfrage per WhatsApp', payPackageBtn: 'Paket online bezahlen', connecting: 'Verbindung zu QNB...',
    errTerms: 'Bitte akzeptieren Sie zuerst die AGB und Datenschutzerklärung.', errAmount: 'Bitte geben Sie einen gültigen Betrag ein.',
    errContact: 'Bitte geben Sie Ihren Namen und Ihre WhatsApp-Nummer oder E-Mail ein.',
    noTrips: 'Derzeit sind keine buchbaren Touren verfügbar.',
    sec2Title: 'Schnelle Anzahlung & Direktzahlung', sec2Sub: 'Begleichen Sie eine Buchungsanzahlung oder Restzahlung direkt per Karte.',
    guestName: 'Vollständiger Name', guestEmail: 'E-Mail (für Quittung)', guestPhone: 'WhatsApp / Telefon',
    ticketRef: 'Buchungs-Nr. (Optional)', purpose: 'Verwendungszweck / Notizen', purposePh: 'z.B. Anzahlung für Open Water Kurs',
    quickPresets: 'Schnellauswahl:', payDepositBtn: 'Anzahlung jetzt zahlen',
    catLabels: { courses: 'PADI Tauchkurse', diving: 'Tägliches Tauchen & Wracks', boat: 'Bootstouren & Schnorcheln', safari: 'Wüsten- & Meeressafari', other: 'Ausflüge & Services' },
  },
  fr: {
    badge: 'The Light House Diving Center • Réservation & Paiement',
    titleStart: 'Planifier',
    titleHighlight: '& Payer',
    subtitle: 'Composez votre programme sur mesure en Mer Rouge avec nos tarifs en direct, ou réglez un acompte via le réseau QNB.',
    sec1Title: 'Programme Plongée & Excursions sur Mesure',
    sec1Sub: 'Tarifs et activités en direct — cliquez sur Détails pour voir la fiche complète.',
    day: 'Jour', days: 'Jours', dayPrefix: 'Jour', adults: 'Adultes', children: 'Enfants',
    dateLabel: 'Date souhaitée', activityLabel: 'Choisir une activité / un cours',
    addSameDayTrip: '+ Ajouter une activité le même jour', removeTrip: 'Supprimer',
    viewTrip: 'Voir les détails', perPerson: '/ personne',
    summaryTitle: 'Récapitulatif', summarySub: 'Calcul en direct', duration: 'Durée', guests: 'Participants', total: 'Total',
    egpNote: 'Débité en EGP au taux de change en direct sur le portail QNB.',
    namePh: 'Votre nom *', emailPh: 'Votre e-mail *', phonePh: 'Votre WhatsApp *',
    agreeTerms: "J'accepte les", termsLink: 'Conditions générales', agreePrivacy: "J'accepte la", privacyLink: 'Politique de confidentialité',
    whatsappBtn: 'Demande via WhatsApp', payPackageBtn: 'Payer en ligne', connecting: 'Connexion à QNB...',
    errTerms: 'Veuillez accepter les conditions générales et la politique de confidentialité.', errAmount: 'Veuillez saisir un montant valide.',
    errContact: 'Veuillez saisir votre nom ainsi que votre WhatsApp ou e-mail.',
    noTrips: 'Aucune activité disponible pour le moment.',
    sec2Title: 'Acompte Rapide & Paiement Direct', sec2Sub: 'Réglez un acompte de réservation ou un solde directement par carte.',
    guestName: 'Nom complet', guestEmail: 'E-mail (pour le reçu)', guestPhone: 'WhatsApp / Téléphone',
    ticketRef: 'Référence (Optionnel)', purpose: 'Objet du paiement / Notes', purposePh: 'ex. Acompte cours Open Water',
    quickPresets: 'Montants rapides :', payDepositBtn: "Payer l'acompte",
    catLabels: { courses: 'Cours de Plongée PADI', diving: 'Plongée Quotidienne & Épaves', boat: 'Sorties Bateau & Snorkeling', safari: 'Safari Désert & Mer', other: 'Excursions & Services' },
  },
  pl: {
    badge: 'The Light House Diving Center • Rezerwacja i Płatność',
    titleStart: 'Zaplanuj',
    titleHighlight: 'i Zapłać',
    subtitle: 'Stwórz własny plan nurkowania nad Morzem Czerwonym z cenami na żywo lub opłać zaliczkę bezpiecznie przez QNB.',
    sec1Title: 'Indywidualny Plan Nurkowania i Wycieczek',
    sec1Sub: 'Aktualne wycieczki, kursy i ceny — kliknij Szczegóły, aby zobaczyć pełną ofertę.',
    day: 'Dzień', days: 'Dni', dayPrefix: 'Dzień', adults: 'Dorośli', children: 'Dzieci',
    dateLabel: 'Preferowana data', activityLabel: 'Wybierz wycieczkę / kurs',
    addSameDayTrip: '+ Dodaj kolejną atrakcję tego dnia', removeTrip: 'Usuń',
    viewTrip: 'Zobacz szczegóły', perPerson: '/ os.',
    summaryTitle: 'Podsumowanie', summarySub: 'Kalkulacja na żywo', duration: 'Czas trwania', guests: 'Uczestnicy', total: 'Razem',
    egpNote: 'Rozliczane w EGP po aktualnym kursie na bramce QNB.',
    namePh: 'Imię i nazwisko *', emailPh: 'Adres e-mail *', phonePh: 'Numer WhatsApp *',
    agreeTerms: 'Akceptuję', termsLink: 'Regulamin i warunki zwrotów', agreePrivacy: 'Akceptuję', privacyLink: 'Politykę prywatności',
    whatsappBtn: 'Zapytaj przez WhatsApp', payPackageBtn: 'Zapłać online', connecting: 'Łączenie z QNB...',
    errTerms: 'Najpierw zaakceptuj Regulamin oraz Politykę prywatności.', errAmount: 'Podaj prawidłową kwotę.',
    errContact: 'Podaj imię i nazwisko oraz numer WhatsApp lub e-mail.',
    noTrips: 'Brak dostępnych ofert w tej chwili.',
    sec2Title: 'Szybka Zaliczka i Płatność Bezpośrednia', sec2Sub: 'Opłać zaliczkę za rezerwację lub dopłatę bezpośrednio kartą.',
    guestName: 'Imię i nazwisko', guestEmail: 'E-mail (do potwierdzenia)', guestPhone: 'WhatsApp / Telefon',
    ticketRef: 'Numer rezerwacji (Opcjonalnie)', purpose: 'Cel płatności / Uwagi', purposePh: 'np. Zaliczka za kurs Open Water',
    quickPresets: 'Szybki wybór:', payDepositBtn: 'Zapłać zaliczkę',
    catLabels: { courses: 'Kursy Nurkowania PADI', diving: 'Nurkowanie Dzienne i Wraki', boat: 'Rejsy i Snorkeling', safari: 'Safari Pustynne i Morskie', other: 'Wycieczki i Usługi' },
  },
};

const PAYMENT_LOGOS = [
  { src: '/qnb-logo.png', alt: 'QNB', wrap: 'bg-white', imgClass: 'h-5' },
  { src: '/visa-logo.png', alt: 'Visa', wrap: 'bg-white', imgClass: 'h-4' },
  { src: '/mastercard-logo.png', alt: 'MasterCard', wrap: 'bg-zinc-950 border border-white/15', imgClass: 'h-6' },
  { src: '/meeza-logo.png', alt: 'Meeza', wrap: 'bg-white', imgClass: 'h-5' },
];

function QnbOfficialLogos() {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-blue-950/60 via-[#10193d] to-[#0d1433] border border-blue-400/30 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs sm:text-sm font-bold text-white">
          Pay with Visa, MasterCard, and Meeza through QNB Network.
        </p>
        <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
          3D Secure Verified
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-white/10">
        {PAYMENT_LOGOS.map((logo) => (
          <div key={logo.alt} className={`h-9 px-3 rounded-xl flex items-center justify-center shadow-sm ${logo.wrap}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo.src} alt={logo.alt} className={`${logo.imgClass} w-auto object-contain`} />
          </div>
        ))}
      </div>
    </div>
  );
}

function GuestCounter({
  label,
  value,
  min,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="flex items-center gap-3 bg-black/70 px-4 py-2 rounded-2xl border border-white/10 text-xs">
      <span className="text-zinc-400 font-medium">{label}:</span>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        className="w-6 h-6 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-cyan-400 font-bold cursor-pointer"
      >
        -
      </button>
      <span className="text-white font-bold text-sm w-4 text-center">{value}</span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        className="w-6 h-6 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-cyan-400 font-bold cursor-pointer"
      >
        +
      </button>
    </div>
  );
}

function ConsentBoxes({
  lang,
  t,
  termsChecked,
  privacyChecked,
  onTerms,
  onPrivacy,
}: {
  lang: SupportedLang;
  t: LocaleCopy;
  termsChecked: boolean;
  privacyChecked: boolean;
  onTerms: (v: boolean) => void;
  onPrivacy: (v: boolean) => void;
}) {
  return (
    <div className="space-y-2.5 text-xs text-zinc-300">
      <label className="flex items-start gap-2.5 cursor-pointer">
        <input type="checkbox" checked={termsChecked} onChange={(e) => onTerms(e.target.checked)} className="rounded accent-cyan-500 mt-0.5" />
        <span>
          {t.agreeTerms}{' '}
          <Link href={`/${lang}/terms`} target="_blank" className="text-cyan-400 underline">{t.termsLink}</Link>
        </span>
      </label>
      <label className="flex items-start gap-2.5 cursor-pointer">
        <input type="checkbox" checked={privacyChecked} onChange={(e) => onPrivacy(e.target.checked)} className="rounded accent-cyan-500 mt-0.5" />
        <span>
          {t.agreePrivacy}{' '}
          <Link href={`/${lang}/privacy`} target="_blank" className="text-cyan-400 underline">{t.privacyLink}</Link>
        </span>
      </label>
    </div>
  );
}

interface BookingMetaPayload {
  bookingType: string;
  customerName: string;
  customerEmail: string;
  customerWhatsapp: string;
  tripTitle: string;
  tripDate: string;
  guestsBreakdown: string;
  notes: string;
}

interface DayPlan {
  day: number;
  date: string;
  slugs: string[];
}

async function openQnbSession(
  amount: number,
  description: string,
  locale: string,
  meta: BookingMetaPayload,
  ticketNumber?: string
): Promise<void> {
  const raw = localStorage.getItem('lh_qnb_tokens') || '[]';
  const parsed = JSON.parse(raw);
  const tokens = Array.isArray(parsed) ? parsed.filter((tk): tk is string => typeof tk === 'string' && tk.trim().length > 0) : [];

  const res = await fetch('/api/pay', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      amount,
      description: ticketNumber ? `${description} [${ticketNumber}]` : description,
      locale,
      tokens,
      ...meta,
    }),
  });

  const data = await res.json();
  if (!res.ok || !data?.success) throw new Error(data?.error || 'Failed to initiate payment session.');

  if (data?.sessionId && data?.checkoutScriptUrl) {
    const win = window as unknown as { Checkout?: { configure: (c: { session: { id: string } }) => void; showPaymentPage: () => void } };
    if (!win.Checkout) {
      await new Promise<void>((resolve, reject) => {
        const s = document.createElement('script');
        s.src = data.checkoutScriptUrl;
        s.onload = () => resolve();
        s.onerror = () => reject(new Error('Failed to load QNB Checkout script'));
        document.head.appendChild(s);
      });
    }
    if (!win.Checkout) throw new Error('QNB Checkout gateway failed to initialize.');
    win.Checkout.configure({ session: { id: data.sessionId } });
    win.Checkout.showPaymentPage();
    return;
  }

  const targetUrl = data?.redirectUrl || data?.checkoutUrl || data?.url;
  if (targetUrl) {
    window.location.assign(targetUrl);
    return;
  }
  throw new Error('QNB payment session created, but no checkout page was returned.');
}

export default function PlanAndPayClient({ trips, locale }: { trips: SanityTrip[]; locale: string }) {
  const lang: SupportedLang = (['en', 'de', 'fr', 'pl'].includes(locale) ? locale : 'en') as SupportedLang;
  const t = UI_TEXT[lang];
  const defaultSlug = (i: number) => trips[i % Math.max(trips.length, 1)]?.slug || '';

  const [selectedDaysCount, setSelectedDaysCount] = useState(1);
  const [itinerary, setItinerary] = useState<DayPlan[]>([
    { day: 1, date: '', slugs: [defaultSlug(0)] },
    { day: 2, date: '', slugs: [defaultSlug(1)] },
    { day: 3, date: '', slugs: [defaultSlug(2)] },
    { day: 4, date: '', slugs: [defaultSlug(3)] },
  ]);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);

  const [packageTerms, setPackageTerms] = useState(false);
  const [packagePrivacy, setPackagePrivacy] = useState(false);
  const [packageGuestName, setPackageGuestName] = useState('');
  const [packageGuestEmail, setPackageGuestEmail] = useState('');
  const [packageGuestPhone, setPackageGuestPhone] = useState('');
  const [packageError, setPackageError] = useState<string | null>(null);
  const [packageLoading, setPackageLoading] = useState(false);

  const [depositData, setDepositData] = useState({ fullName: '', email: '', phone: '', ticketNumber: '', purpose: '', amount: '50' });
  const [depositTerms, setDepositTerms] = useState(false);
  const [depositPrivacy, setDepositPrivacy] = useState(false);
  const [depositError, setDepositError] = useState<string | null>(null);
  const [depositLoading, setDepositLoading] = useState(false);

  const groupedTrips = trips.reduce<Record<string, SanityTrip[]>>((acc, trip) => {
    const key = trip.category || 'other';
    if (!acc[key]) acc[key] = [];
    acc[key].push(trip);
    return acc;
  }, {});

  const handleAddTripToDay = (dayIndex: number) => {
    setItinerary((prev) =>
      prev.map((slot, i) => {
        if (i !== dayIndex) return slot;
        const nextDefault = defaultSlug(slot.slugs.length + dayIndex);
        return { ...slot, slugs: [...slot.slugs, nextDefault] };
      })
    );
  };

  const handleRemoveTripFromDay = (dayIndex: number, tripIndex: number) => {
    setItinerary((prev) =>
      prev.map((slot, i) => {
        if (i !== dayIndex || slot.slugs.length <= 1) return slot;
        return { ...slot, slugs: slot.slugs.filter((_, idx) => idx !== tripIndex) };
      })
    );
  };

  const handleChangeTripInDay = (dayIndex: number, tripIndex: number, newSlug: string) => {
    setItinerary((prev) =>
      prev.map((slot, i) => {
        if (i !== dayIndex) return slot;
        return {
          ...slot,
          slugs: slot.slugs.map((s, idx) => (idx === tripIndex ? newSlug : s)),
        };
      })
    );
  };

  const calculateTotal = (): number => {
    let total = 0;
    for (let i = 0; i < selectedDaysCount; i += 1) {
      const daySlugs = itinerary[i]?.slugs || [];
      for (const slug of daySlugs) {
        const trip = trips.find((tr) => tr.slug === slug);
        if (trip) total += trip.price * adults + trip.price * 0.5 * children;
      }
    }
    return Math.round(total * 100) / 100;
  };

  const handleWhatsAppInquiry = (): void => {
    const lines = itinerary.slice(0, selectedDaysCount).map((item, i) => {
      const dayTitles = item.slugs.map((slug) => {
        const trip = trips.find((tr) => tr.slug === slug);
        const cost = trip ? trip.price * adults + trip.price * 0.5 * children : 0;
        return `${trip?.title || 'Trip'} (€${cost})`;
      });
      return `*Day 0${i + 1}* [${item.date || 'Flexible'}]: ${dayTitles.join(' + ')}`;
    });
    const msg = `*New Booking Request - The Light House*%0APlan: ${selectedDaysCount} ${t.days} | ${adults}A, ${children}C%0A${lines.join('%0A')}%0A*Total:* €${calculateTotal()}`;
    window.open(`https://wa.me/201036930803?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  const onPackagePay = async () => {
    setPackageError(null);
    if (!packageTerms || !packagePrivacy) return setPackageError(t.errTerms);
    if (!packageGuestName.trim() || (!packageGuestPhone.trim() && !packageGuestEmail.trim())) {
      return setPackageError(t.errContact);
    }
    const total = calculateTotal();
    if (!total || total <= 0) return setPackageError(t.errAmount);
    setPackageLoading(true);
    try {
      const selectedDays = itinerary.slice(0, selectedDaysCount).map((item, idx) => {
        const names = item.slugs.map((slug) => trips.find((tr) => tr.slug === slug)?.title || slug);
        return `Day ${idx + 1} (${item.date || 'Flexible'}): ${names.join(' + ')}`;
      });
      const firstTrip = trips.find((tr) => tr.slug === itinerary[0]?.slugs[0])?.title || 'Diving Package';
      const firstDate = itinerary[0]?.date || 'Flexible';

      await openQnbSession(
        total,
        `${selectedDaysCount}D: ${firstTrip} (${adults}A/${children}C)`,
        lang,
        {
          bookingType: 'Custom Package',
          customerName: packageGuestName.trim(),
          customerEmail: packageGuestEmail.trim(),
          customerWhatsapp: packageGuestPhone.trim(),
          tripTitle: selectedDays.join(' | '),
          tripDate: firstDate,
          guestsBreakdown: `${adults} Adults, ${children} Children`,
          notes: `${selectedDaysCount} Days Itinerary`,
        },
        `PKG-${Date.now().toString().slice(-4)}`
      );
    } catch (err: unknown) {
      setPackageError(err instanceof Error ? err.message : 'Could not connect to QNB payment gateway.');
      setPackageLoading(false);
    }
  };

  const onDepositSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDepositError(null);
    if (!depositTerms || !depositPrivacy) return setDepositError(t.errTerms);
    const amount = Number(depositData.amount);
    if (!amount || amount <= 0) return setDepositError(t.errAmount);
    setDepositLoading(true);
    try {
      await openQnbSession(
        amount,
        depositData.purpose || 'Direct Dive Center Deposit',
        lang,
        {
          bookingType: 'Quick Deposit',
          customerName: depositData.fullName.trim(),
          customerEmail: depositData.email.trim(),
          customerWhatsapp: depositData.phone.trim(),
          tripTitle: depositData.purpose || 'Direct Dive Center Deposit',
          tripDate: 'See Notes / Ref',
          guestsBreakdown: 'Deposit / Balance Payment',
          notes: depositData.ticketNumber ? `Ticket/Ref: ${depositData.ticketNumber}` : '-',
        },
        depositData.ticketNumber || `DEP-${Date.now().toString().slice(-4)}`
      );
    } catch (err: unknown) {
      setDepositError(err instanceof Error ? err.message : 'Payment gateway connection failed.');
      setDepositLoading(false);
    }
  };

  const depositFields = [
    { key: 'fullName' as const, label: t.guestName, type: 'text', placeholder: 'Michael Schmidt' },
    { key: 'email' as const, label: t.guestEmail, type: 'email', placeholder: 'diver@example.com' },
    { key: 'phone' as const, label: t.guestPhone, type: 'tel', placeholder: '+20 100 000 0000' },
  ];

  return (
    <main className="relative w-full min-h-screen bg-[#040712] text-white pt-32 pb-28 px-4 sm:px-6 antialiased overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            {t.badge}
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight">
            {t.titleStart} <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">{t.titleHighlight}</span>
          </h1>
          <p className="text-zinc-300 text-sm md:text-base leading-relaxed">{t.subtitle}</p>
        </div>

        {/* 01: Custom Itinerary */}
        <section className="bg-[#0b1022]/95 border border-blue-500/20 rounded-3xl p-6 lg:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
          <div className="flex flex-wrap items-center justify-between gap-6 mb-8 pb-6 border-b border-white/10">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2.5">
                <span className="px-2.5 py-0.5 rounded-lg bg-cyan-500/15 text-cyan-300 text-sm font-mono border border-cyan-500/30">01</span>
                {t.sec1Title}
              </h2>
              <p className="text-xs text-zinc-400 mt-1">{t.sec1Sub}</p>
            </div>

            <div className="flex items-center gap-1.5 bg-black/70 p-1.5 rounded-2xl border border-white/10">
              {[1, 2, 3, 4].map((num) => (
                <button
                  key={`day-btn-${num}`}
                  type="button"
                  onClick={() => setSelectedDaysCount(num)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    selectedDaysCount === num ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25' : 'text-zinc-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {num} {num === 1 ? t.day : t.days}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <GuestCounter label={t.adults} value={adults} min={1} onChange={setAdults} />
              <GuestCounter label={t.children} value={children} min={0} onChange={setChildren} />
            </div>
          </div>

          {packageError && <div className="mb-6 p-4 rounded-xl bg-red-950/80 border border-red-500/70 text-red-200 text-xs sm:text-sm font-semibold">{packageError}</div>}

          {trips.length === 0 ? (
            <div className="py-12 text-center text-zinc-400 text-sm">{t.noTrips}</div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 space-y-5">
                {itinerary.slice(0, selectedDaysCount).map((item, idx) => {
                  const dayTrips = item.slugs.map((slug) => trips.find((tr) => tr.slug === slug) || trips[0]);
                  const primaryTrip = dayTrips[0];
                  const dayTotalPerPerson = dayTrips.reduce((sum, tr) => sum + tr.price, 0);

                  return (
                    <div key={`day-slot-${item.day}`} className="bg-black/50 border border-white/10 hover:border-cyan-500/45 rounded-2xl p-4 sm:p-5 transition-all duration-300 space-y-4">
                      <div className="flex flex-col md:flex-row gap-5">
                        <Link href={`/${lang}/services/${primaryTrip.slug}`} target="_blank" rel="noopener noreferrer" className="relative w-full md:w-44 h-36 rounded-2xl overflow-hidden bg-zinc-900 shrink-0 border border-white/10 group">
                          <Image src={primaryTrip.img} alt={primaryTrip.title} fill sizes="(max-width: 768px) 100vw, 176px" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                          <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-lg bg-black/75 border border-cyan-400/40 text-cyan-300 font-mono font-bold text-[11px]">{t.dayPrefix} 0{idx + 1}</span>
                          <span className="absolute bottom-2.5 left-2.5 text-white font-black text-base">
                            €{dayTotalPerPerson} <span className="text-[10px] font-normal text-zinc-300">{t.perPerson}</span>
                          </span>
                        </Link>

                        <div className="flex-1 flex flex-col justify-between space-y-3">
                          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                            <div className="sm:col-span-8 space-y-2.5">
                              <label className="block text-[11px] font-semibold text-zinc-400">{t.activityLabel}</label>
                              {dayTrips.map((selectedTr, tIdx) => (
                                <div key={`day-${idx}-trip-${tIdx}`} className="flex items-center gap-2">
                                  <select
                                    value={selectedTr.slug}
                                    aria-label={`${t.activityLabel} ${idx + 1} - ${tIdx + 1}`}
                                    onChange={(e) => handleChangeTripInDay(idx, tIdx, e.target.value)}
                                    className="w-full bg-[#11182d] border border-zinc-700 hover:border-cyan-500 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white font-semibold focus:outline-none focus:border-cyan-400"
                                  >
                                    {Object.entries(groupedTrips).map(([catKey, catTrips]) => (
                                      <optgroup key={catKey} label={t.catLabels[catKey] || catKey.toUpperCase()}>
                                        {catTrips.map((tr) => (
                                          <option key={tr.slug} value={tr.slug} className="bg-zinc-950 text-white">{tr.title} — €{tr.price}</option>
                                        ))}
                                      </optgroup>
                                    ))}
                                  </select>
                                  {dayTrips.length > 1 && (
                                    <button
                                      type="button"
                                      title={t.removeTrip}
                                      onClick={() => handleRemoveTripFromDay(idx, tIdx)}
                                      className="px-2.5 py-2.5 rounded-xl bg-red-950/70 hover:bg-red-900 text-red-300 border border-red-500/30 text-xs font-bold shrink-0 cursor-pointer"
                                    >
                                      ×
                                    </button>
                                  )}
                                </div>
                              ))}

                              <button
                                type="button"
                                onClick={() => handleAddTripToDay(idx)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-bold transition cursor-pointer"
                              >
                                {t.addSameDayTrip}
                              </button>
                            </div>

                            <div className="sm:col-span-4">
                              <label className="block text-[11px] font-semibold text-zinc-400 mb-2.5">{t.dateLabel}</label>
                              <input
                                type="date"
                                value={item.date}
                                aria-label={`${t.dateLabel} ${idx + 1}`}
                                onChange={(e) => setItinerary((prev) => prev.map((s, i) => (i === idx ? { ...s, date: e.target.value } : s)))}
                                style={{ colorScheme: 'dark' }}
                                className="w-full bg-[#11182d] text-white border border-zinc-700 hover:border-cyan-500 rounded-xl px-3 py-2.5 text-xs focus:outline-none focus:border-cyan-400"
                              />
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pt-1">
                            <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">{primaryTrip.desc || primaryTrip.title}</p>
                            <Link href={`/${lang}/services/${primaryTrip.slug}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 text-cyan-300 border border-cyan-500/35 text-xs font-bold shrink-0 transition">
                              <span>{t.viewTrip}</span><span>↗</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="lg:col-span-4 bg-black/70 border border-white/10 rounded-2xl p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-black text-white">{t.summaryTitle}</h3>
                    <p className="text-xs text-zinc-400">{selectedDaysCount} {selectedDaysCount === 1 ? t.day : t.days} • {t.summarySub}</p>
                  </div>
                  <div className="bg-[#10162b] rounded-2xl p-4 border border-blue-500/25 space-y-2">
                    <div className="flex justify-between text-xs text-zinc-400">
                      <span>{t.duration}:</span>
                      <span className="text-white font-semibold">{selectedDaysCount} {selectedDaysCount === 1 ? t.day : t.days}</span>
                    </div>
                    <div className="flex justify-between text-xs text-zinc-400">
                      <span>{t.guests}:</span>
                      <span className="text-white font-semibold">{adults} {t.adults}, {children} {t.children}</span>
                    </div>
                    <div className="border-t border-white/10 pt-3 flex items-baseline justify-between">
                      <span className="text-sm font-bold text-zinc-200">{t.total}:</span>
                      <span className="text-3xl font-black text-amber-400">€{calculateTotal()}</span>
                    </div>
                    <p className="text-[11px] text-zinc-400">{t.egpNote}</p>
                  </div>

                  <div className="space-y-2">
                    <input type="text" placeholder={t.namePh} value={packageGuestName} onChange={(e) => setPackageGuestName(e.target.value)} className="w-full bg-[#11182d] border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500" />
                    <input type="email" placeholder={t.emailPh} value={packageGuestEmail} onChange={(e) => setPackageGuestEmail(e.target.value)} className="w-full bg-[#11182d] border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500" />
                    <input type="tel" placeholder={t.phonePh} value={packageGuestPhone} onChange={(e) => setPackageGuestPhone(e.target.value)} className="w-full bg-[#11182d] border border-zinc-800 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500" />
                  </div>

                  <ConsentBoxes lang={lang} t={t} termsChecked={packageTerms} privacyChecked={packagePrivacy} onTerms={setPackageTerms} onPrivacy={setPackagePrivacy} />
                  <QnbOfficialLogos />
                </div>

                <div className="space-y-2.5">
                  <button type="button" onClick={handleWhatsAppInquiry} className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl transition text-xs sm:text-sm cursor-pointer">
                    💬 {t.whatsappBtn}
                  </button>
                  <button type="button" disabled={packageLoading} onClick={() => { void onPackagePay(); }} className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-black py-4 rounded-xl transition text-xs sm:text-sm shadow-lg shadow-blue-600/30 disabled:opacity-50 cursor-pointer">
                    {packageLoading ? t.connecting : `${t.payPackageBtn} (€${calculateTotal()})`}
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* 02: Quick Deposit */}
        <section className="bg-gradient-to-br from-[#0c1226] via-[#080d1d] to-[#050812] border border-cyan-500/30 rounded-3xl p-6 lg:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 pb-6 border-b border-white/10">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2.5">
                <span className="px-2.5 py-0.5 rounded-lg bg-cyan-500/15 text-cyan-300 text-sm font-mono border border-cyan-500/30">02</span>
                {t.sec2Title}
              </h2>
              <p className="text-xs text-zinc-400 mt-1">{t.sec2Sub}</p>
            </div>
            <QnbOfficialLogos />
          </div>

          {depositError && <div className="mb-6 p-4 rounded-xl bg-red-950/80 border border-red-500/70 text-red-200 text-xs sm:text-sm font-semibold">{depositError}</div>}

          <form onSubmit={(e) => { void onDepositSubmit(e); }} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {depositFields.map((f) => (
                <div key={f.key}>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5">{f.label}</label>
                  <input
                    type={f.type}
                    required
                    placeholder={f.placeholder}
                    value={depositData[f.key]}
                    onChange={(e) => setDepositData({ ...depositData, [f.key]: e.target.value })}
                    className="w-full bg-[#11182d] border border-zinc-700 rounded-xl px-4 py-3 text-white text-sm focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">{t.ticketRef}</label>
                <input type="text" placeholder="LHD-884" value={depositData.ticketNumber} onChange={(e) => setDepositData({ ...depositData, ticketNumber: e.target.value })} className="w-full bg-[#11182d] border border-zinc-700 rounded-xl px-4 py-3 text-white text-sm focus:border-cyan-400 focus:outline-none" />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">{t.purpose}</label>
                <input type="text" required placeholder={t.purposePh} value={depositData.purpose} onChange={(e) => setDepositData({ ...depositData, purpose: e.target.value })} className="w-full bg-[#11182d] border border-zinc-700 rounded-xl px-4 py-3 text-white text-sm focus:border-cyan-400 focus:outline-none" />
              </div>
            </div>

            <div className="bg-black/40 border border-white/10 rounded-2xl p-4">
              <ConsentBoxes lang={lang} t={t} termsChecked={depositTerms} privacyChecked={depositPrivacy} onTerms={setDepositTerms} onPrivacy={setDepositPrivacy} />
            </div>

            <div className="bg-black/55 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                <span className="text-xs text-zinc-400 mr-1 font-medium">{t.quickPresets}</span>
                {['35', '50', '60', '100', '180'].map((preset) => (
                  <button
                    key={`preset-${preset}`}
                    type="button"
                    onClick={() => setDepositData({ ...depositData, amount: preset })}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      depositData.amount === preset ? 'bg-cyan-500 text-black shadow-md shadow-cyan-500/30' : 'bg-zinc-900 text-zinc-300 hover:text-white border border-zinc-800'
                    }`}
                  >
                    €{preset}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3 w-full md:w-auto">
                <div className="relative flex-1 md:w-40">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-400 font-bold text-sm">€</span>
                  <input type="number" required min="1" value={depositData.amount} onChange={(e) => setDepositData({ ...depositData, amount: e.target.value })} className="w-full bg-[#11182d] border border-zinc-700 rounded-xl pl-8 pr-4 py-3 text-white font-black text-lg focus:border-cyan-400 focus:outline-none" />
                </div>
                <button type="submit" disabled={depositLoading} className="px-7 py-3.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-black rounded-xl transition shadow-lg shadow-blue-600/30 disabled:opacity-50 whitespace-nowrap text-sm cursor-pointer">
                  {depositLoading ? t.connecting : t.payDepositBtn}
                </button>
              </div>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}

'use client';

import { useEffect, useState } from 'react';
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

type Lang = 'en' | 'de' | 'fr' | 'pl';

interface DayActivity {
  slug: string;
  guests: number;
}

interface DaySlot {
  day: number;
  date: string;
  activities: DayActivity[];
}

interface SavedPlanPayload {
  dc?: number;
  it?: { d?: string; a?: { s: string; g?: number; ad?: number }[] }[];
  g?: { n?: string; e?: string; p?: string; c?: string };
}

const SITE_URL = 'https://www.thelighthousee.com';
const BRAND_NAME = 'The Light House';
const PROVIDER_ID = `${SITE_URL}/#provider`;
const MAPS_URL = 'https://maps.app.goo.gl/gzKJCPirGvcorPrT7';

const COUNTRIES = [
  'Egypt', 'Germany', 'France', 'Poland', 'United Kingdom', 'United States',
  'Italy', 'Spain', 'Netherlands', 'Belgium', 'Switzerland', 'Austria',
  'Sweden', 'Norway', 'Denmark', 'Finland', 'Czech Republic', 'Romania',
  'Hungary', 'Greece', 'Russia', 'Ukraine', 'Saudi Arabia', 'United Arab Emirates',
  'Qatar', 'Kuwait', 'Jordan', 'Lebanon', 'Canada', 'Australia', 'Brazil', 'India',
] as const;

const KEYS = [
  'badge', 'titleStart', 'titleHighlight', 'subtitle', 'sec1Title', 'sec1Sub',
  'day', 'days', 'dayPrefix', 'guests', 'dateLabel', 'changeTrip',
  'closeGrid', 'addSameDay', 'removeTrip', 'viewTrip', 'perPerson',
  'summaryTitle', 'summarySub', 'duration', 'total', 'egpNote',
  'namePh', 'emailPh', 'phonePh', 'countryPh', 'agreeTerms', 'termsLink',
  'agreePrivacy', 'privacyLink', 'whatsappBtn', 'copyLinkBtn', 'linkCopied',
  'payPackageBtn', 'connecting', 'errTerms', 'errAmount', 'errContact', 'noTrips',
  'sec2Title', 'sec2Sub', 'guestName', 'guestEmail', 'guestPhone', 'guestCountry',
  'ticketRef', 'purpose', 'purposePh', 'quickPresets', 'payDepositBtn',
] as const;

const DICT: Record<Lang, readonly string[]> = {
  en: [
    'The Light House Diving Center • Direct Booking & Pay', 'Plan', '& Pay',
    'Build your custom Red Sea itinerary with live prices synced directly from our center, or pay a reservation deposit securely via QNB Network.',
    'Custom Diving & Sea Itinerary', 'Live trips, courses & prices — click any activity to view its full page.',
    'Day', 'Days', 'Day', 'Guests', 'Preferred Date', 'Select / Change Trip',
    'Close Grid', '+ Add Another Activity on Same Day', 'Remove', 'View Trip Details', '/ person',
    'Package Summary', 'Live Calculation', 'Duration', 'Total',
    "Settled in EGP at the live exchange rate on QNB's gateway.",
    'Your Full Name *', 'Your Email *', 'Your WhatsApp / Phone *', 'Select Country *',
    'I agree to the', 'Terms & Conditions', 'I acknowledge the', 'Refund & Privacy Policy',
    'WhatsApp Detailed Inquiry', 'Copy Direct Payment Link', '✓ Payment Link Copied!',
    'Pay Package Online', 'Connecting to QNB...',
    'Please accept the Terms & Conditions and Privacy Policy first.',
    'Please select at least one trip or enter a valid amount.',
    'Please enter your Name and WhatsApp or Email so we can confirm your booking.',
    'No priced activities are currently available.',
    'Quick Deposit & Direct Card Payment',
    'Settle a reservation deposit, ticket balance, or private excursion directly.',
    'Guest Full Name', 'Email (For Receipt)', 'WhatsApp / Phone', 'Country',
    'Ticket / Ref (Optional)', 'Payment Purpose / Notes',
    'e.g. Deposit for Open Water Course or Boat Trip', 'Quick Amounts:', 'Pay Deposit Now',
  ],
  de: [
    'The Light House Tauchzentrum • Direktbuchung & Zahlung', 'Planen', '& Zahlen',
    'Stellen Sie Ihr persönliches Rotes-Meer-Programm mit Live-Preisen zusammen oder zahlen Sie Ihre Anzahlung sicher über QNB.',
    'Individueller Tauch- & Ausflugsplan', 'Aktuelle Touren, Kurse & Preise — klicken Sie auf Details für die vollständige Seite.',
    'Tag', 'Tage', 'Tag', 'Gäste', 'Wunschdatum', 'Tour wählen / ändern',
    'Schließen', '+ Weitere Aktivität am selben Tag', 'Entfernen', 'Tour-Details ansehen', '/ Person',
    'Paket-Übersicht', 'Live-Preisberechnung', 'Dauer', 'Gesamtbetrag',
    'Abrechnung sicher in EGP zum aktuellen Wechselkurs über QNB.',
    'Ihr Name *', 'Ihre E-Mail *', 'Ihre WhatsApp-Nummer *', 'Land auswählen *',
    'Ich akzeptiere die', 'AGB & Stornierungsbedingungen', 'Ich akzeptiere die', 'Datenschutzerklärung',
    'Anfrage per WhatsApp', 'Zahlungslink kopieren', '✓ Zahlungslink kopiert!',
    'Paket online bezahlen', 'Verbindung zu QNB...',
    'Bitte akzeptieren Sie zuerst die AGB und Datenschutzerklärung.',
    'Bitte wählen Sie mindestens eine Tour aus.',
    'Bitte geben Sie Ihren Namen und Ihre WhatsApp-Nummer oder E-Mail ein.',
    'Derzeit sind keine buchbaren Touren verfügbar.',
    'Schnelle Anzahlung & Direktzahlung',
    'Begleichen Sie eine Buchungsanzahlung oder Restzahlung direkt per Karte.',
    'Vollständiger Name', 'E-Mail (für Quittung)', 'WhatsApp / Telefon', 'Land',
    'Buchungs-Nr. (Optional)', 'Verwendungszweck / Notizen',
    'z.B. Anzahlung für Open Water Kurs', 'Schnellauswahl:', 'Anzahlung jetzt zahlen',
  ],
  fr: [
    'The Light House Diving Center • Réservation & Paiement', 'Planifier', '& Payer',
    'Composez votre programme sur mesure en Mer Rouge avec nos tarifs en direct, ou réglez un acompte via le réseau QNB.',
    'Programme Plongée & Excursions sur Mesure', 'Tarifs et activités en direct — cliquez sur Détails pour voir la fiche complète.',
    'Jour', 'Jours', 'Jour', 'Participants', 'Date souhaitée', 'Choisir / changer',
    'Fermer', '+ Ajouter une activité le même jour', 'Supprimer', 'Voir les détails', '/ personne',
    'Récapitulatif', 'Calcul en direct', 'Durée', 'Total',
    'Débité en EGP au taux de change en direct sur le portail QNB.',
    'Votre nom *', 'Votre e-mail *', 'Votre WhatsApp *', 'Choisir un pays *',
    "J'accepte les", 'Conditions générales', "J'accepte la", 'Politique de confidentialité',
    'Demande via WhatsApp', 'Copier le lien de paiement', '✓ Lien copié !',
    'Payer en ligne', 'Connexion à QNB...',
    'Veuillez accepter les conditions générales et la politique de confidentialité.',
    'Veuillez sélectionner au moins une activité.',
    'Veuillez saisir votre nom ainsi que votre WhatsApp ou e-mail.',
    'Aucune activité disponible pour le moment.',
    'Acompte Rapide & Paiement Direct',
    'Réglez un acompte de réservation ou un solde directement par carte.',
    'Nom complet', 'E-mail (pour le reçu)', 'WhatsApp / Téléphone', 'Pays',
    'Référence (Optionnel)', 'Objet du paiement / Notes',
    'ex. Acompte cours Open Water', 'Montants rapides :', "Payer l'acompte",
  ],
  pl: [
    'The Light House Diving Center • Rezerwacja i Płatność', 'Zaplanuj', 'i Zapłać',
    'Stwórz własny plan nurkowania nad Morzem Czerwonym z cenami na żywo lub opłać zaliczkę bezpiecznie przez QNB.',
    'Indywidualny Plan Nurkowania i Wycieczek', 'Aktualne wycieczki, kursy i ceny — kliknij Szczegóły, aby zobaczyć pełną ofertę.',
    'Dzień', 'Dni', 'Dzień', 'Uczestnicy', 'Preferowana data', 'Wybierz / zmień',
    'Zamknij', '+ Dodaj kolejną atrakcję tego dnia', 'Usuń', 'Zobacz szczegóły', '/ os.',
    'Podsumowanie', 'Kalkulacja na żywo', 'Czas trwania', 'Razem',
    'Rozliczane w EGP po aktualnym kursie na bramce QNB.',
    'Imię i nazwisko *', 'Adres e-mail *', 'Numer WhatsApp *', 'Wybierz kraj *',
    'Akceptuję', 'Regulamin i warunki zwrotów', 'Akceptuję', 'Politykę prywatności',
    'Zapytaj przez WhatsApp', 'Kopiuj link do płatności', '✓ Skopiowano link!',
    'Zapłać online', 'Łączenie z QNB...',
    'Najpierw zaakceptuj Regulamin oraz Politykę prywatności.',
    'Wybierz co najmniej jedną wycieczkę.',
    'Podaj imię i nazwisko oraz numer WhatsApp lub e-mail.',
    'Brak dostępnych ofert w tej chwili.',
    'Szybka Zaliczka i Płatność Bezpośrednia',
    'Opłać zaliczkę za rezerwację lub dopłatę bezpośrednio kartą.',
    'Imię i nazwisko', 'E-mail (do potwierdzenia)', 'WhatsApp / Telefon', 'Kraj',
    'Numer rezerwacji (Opcjonalnie)', 'Cel płatności / Uwagi',
    'np. Zaliczka za kurs Open Water', 'Szybki wybór:', 'Zapłać zaliczkę',
  ],
};

const CATS: Record<Lang, Record<string, string>> = {
  en: { courses: 'PADI Diving Courses', diving: 'Daily Diving & Wrecks', boat: 'Boat Trips & Snorkeling', safari: 'Desert & Sea Safari', other: 'Excursions & Services' },
  de: { courses: 'PADI Tauchkurse', diving: 'Tägliches Tauchen & Wracks', boat: 'Bootstouren & Schnorcheln', safari: 'Wüsten- & Meeressafari', other: 'Ausflüge & Services' },
  fr: { courses: 'Cours de Plongée PADI', diving: 'Plongée Quotidienne & Épaves', boat: 'Sorties Bateau & Snorkeling', safari: 'Safari Désert & Mer', other: 'Excursions & Services' },
  pl: { courses: 'Kursy Nurkowania PADI', diving: 'Nurkowanie Dzienne i Wraki', boat: 'Rejsy i Snorkeling', safari: 'Safari Pustynne i Morskie', other: 'Wycieczki i Usługi' },
};

function getCopy(lang: Lang) {
  const arr = DICT[lang];
  return Object.fromEntries(KEYS.map((k, idx) => [k, arr[idx]])) as Record<(typeof KEYS)[number], string>;
}

const FIELD_STYLE = 'w-full bg-[#11182d] border border-zinc-700 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:border-cyan-400';

function encodePlan(data: SavedPlanPayload): string {
  const bytes = new TextEncoder().encode(JSON.stringify(data));
  let bin = '';
  for (const b of bytes) {
    bin += String.fromCharCode(b);
  }
  return btoa(bin).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
}

function decodePlan(encoded: string): SavedPlanPayload | null {
  try {
    const normalized = encoded.replaceAll('-', '+').replaceAll('_', '/');
    const padLen = (4 - (normalized.length % 4)) % 4;
    const bin = atob(normalized + '='.repeat(padLen));
    const bytes = Uint8Array.from(bin, (c) => c.codePointAt(0) || 0);
    return JSON.parse(new TextDecoder().decode(bytes)) as SavedPlanPayload;
  } catch {
    return null;
  }
}

function buildPlanJsonLd(lang: Lang, trips: SanityTrip[], pageTitle: string, description: string) {
  const pageUrl = `${SITE_URL}/${lang}/search`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SportsActivityLocation',
        '@id': PROVIDER_ID,
        name: BRAND_NAME,
        url: `${SITE_URL}/${lang}`,
        telephone: '+201036930803',
        hasMap: MAPS_URL,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Long Beach Resort, Sahl Hasheesh Road',
          addressLocality: 'Hurghada',
          addressRegion: 'Red Sea Governorate',
          postalCode: '84511',
          addressCountry: 'EG',
        },
        geo: { '@type': 'GeoCoordinates', latitude: 27.0831464, longitude: 33.8600943 },
      },
      {
        '@type': 'WebPage',
        url: pageUrl,
        name: `${pageTitle} | ${BRAND_NAME} Hurghada`,
        description,
        inLanguage: lang,
        provider: { '@id': PROVIDER_ID },
      },
      {
        '@type': 'ItemList',
        name: `${BRAND_NAME} Hurghada Custom Packages & Trips`,
        numberOfItems: trips.length,
        itemListElement: trips.slice(0, 12).map((tr, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: `${SITE_URL}/${lang}/services/${tr.slug}`,
          item: {
            '@type': 'TouristTrip',
            name: tr.title,
            description: tr.desc || `${tr.title} with ${BRAND_NAME} in Hurghada, Red Sea.`,
            url: `${SITE_URL}/${lang}/services/${tr.slug}`,
            offers: {
              '@type': 'Offer',
              price: tr.price,
              priceCurrency: 'EUR',
              availability: 'https://schema.org/InStock',
              seller: { '@id': PROVIDER_ID },
            },
          },
        })),
      },
    ],
  };
}

async function launchGateway(payload: Record<string, unknown>) {
  const raw = localStorage.getItem('lh_qnb_tokens') || '[]';
  const parsed = JSON.parse(raw);
  const tokens = Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string' && v.length > 0) : [];
  const res = await fetch('/api/pay', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, tokens }),
  });
  const data = await res.json();
  if (!res.ok || !data?.success) throw new Error(data?.error || 'Payment session error.');
  if (data?.sessionId && data?.checkoutScriptUrl) {
    const w = window as unknown as { Checkout?: { configure: (o: { session: { id: string } }) => void; showPaymentPage: () => void } };
    if (!w.Checkout) {
      await new Promise<void>((resolve, reject) => {
        const tag = document.createElement('script');
        tag.src = data.checkoutScriptUrl;
        tag.onload = () => resolve();
        tag.onerror = () => reject(new Error('Gateway script failed'));
        document.head.appendChild(tag);
      });
    }
    w.Checkout?.configure({ session: { id: data.sessionId } });
    w.Checkout?.showPaymentPage();
    return;
  }
  const dest = data?.redirectUrl || data?.checkoutUrl || data?.url;
  if (dest) window.location.assign(dest);
  else throw new Error('No checkout URL returned.');
}

export default function PlanAndPayClient({ trips, locale }: { trips: SanityTrip[]; locale: string }) {
  const lang: Lang = (['en', 'de', 'fr', 'pl'].includes(locale) ? locale : 'en') as Lang;
  const t = getCopy(lang);
  const pickSlug = (i: number) => trips[i % Math.max(trips.length, 1)]?.slug || '';

  const [daysCount, setDaysCount] = useState(1);
  const [openPickerKey, setOpenPickerKey] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);
  const [itinerary, setItinerary] = useState<DaySlot[]>(
    [1, 2, 3, 4].map((d, i) => ({
      day: d,
      date: '',
      activities: [{ slug: pickSlug(i), guests: 1 }],
    }))
  );

  const [pkgConsent, setPkgConsent] = useState({ terms: false, privacy: false });
  const [pkgGuest, setPkgGuest] = useState({ name: '', email: '', phone: '', country: 'Egypt' });
  const [pkgError, setPkgError] = useState<string | null>(null);
  const [pkgLoading, setPkgLoading] = useState(false);

  const [depData, setDepData] = useState({ name: '', email: '', phone: '', country: 'Egypt', ref: '', purpose: '', amount: '50' });
  const [depConsent, setDepConsent] = useState({ terms: false, privacy: false });
  const [depError, setDepError] = useState<string | null>(null);
  const [depLoading, setDepLoading] = useState(false);

  useEffect(() => {
    const planParam = new URLSearchParams(window.location.search).get('plan');
    if (!planParam) return;
    const saved = decodePlan(planParam);
    if (!saved) return;

    if (typeof saved.dc === 'number' && saved.dc >= 1 && saved.dc <= 4) {
      setDaysCount(saved.dc);
    }
    const savedDays = saved.it;
    if (Array.isArray(savedDays)) {
      setItinerary((prev) =>
        prev.map((slot, idx) => {
          const item = savedDays[idx];
          if (!item) return slot;
          const acts = Array.isArray(item.a)
            ? item.a
                .filter((x) => trips.some((tr) => tr.slug === x.s))
                .map((x) => ({
                  slug: x.s,
                  guests: Math.max(1, Number(x.g ?? x.ad) || 1),
                }))
            : slot.activities;
          return {
            ...slot,
            date: typeof item.d === 'string' ? item.d : '',
            activities: acts.length ? acts : slot.activities,
          };
        })
      );
    }
    if (saved.g) {
      setPkgGuest((prev) => ({
        name: saved.g?.n || prev.name,
        email: saved.g?.e || prev.email,
        phone: saved.g?.p || prev.phone,
        country: saved.g?.c || prev.country,
      }));
    }
  }, [trips]);

  const grouped = trips.reduce<Record<string, SanityTrip[]>>((acc, tr) => {
    (acc[tr.category || 'other'] ||= []).push(tr);
    return acc;
  }, {});

  const updateActivity = (dayIdx: number, actIdx: number, patch: Partial<DayActivity>) => {
    setItinerary((prev) =>
      prev.map((slot, i) =>
        i === dayIdx
          ? { ...slot, activities: slot.activities.map((a, j) => (j === actIdx ? { ...a, ...patch } : a)) }
          : slot
      )
    );
  };

  const selectTripFromGrid = (dayIdx: number, actIdx: number, slug: string) => {
    setItinerary((prev) =>
      prev.map((slot, i) => {
        if (i !== dayIdx) return slot;
        if (actIdx === -1) {
          return { ...slot, activities: [...slot.activities, { slug, guests: 1 }] };
        }
        return {
          ...slot,
          activities: slot.activities.map((a, j) => (j === actIdx ? { ...a, slug } : a)),
        };
      })
    );
    setOpenPickerKey(null);
  };

  const activityCost = (act: DayActivity) => {
    const tr = trips.find((x) => x.slug === act.slug);
    return tr ? tr.price * act.guests : 0;
  };

  const calcTotal = () => {
    let sum = 0;
    for (let i = 0; i < daysCount; i += 1) {
      for (const act of itinerary[i]?.activities || []) sum += activityCost(act);
    }
    return Math.round(sum * 100) / 100;
  };

  const totalGuestsCount = () =>
    itinerary
      .slice(0, daysCount)
      .flatMap((d) => d.activities)
      .reduce((s, a) => s + a.guests, 0);

  const handleCopyShareLink = async () => {
    const payload: SavedPlanPayload = {
      dc: daysCount,
      it: itinerary.slice(0, daysCount).map((d) => ({
        d: d.date,
        a: d.activities.map((x) => ({ s: x.slug, g: x.guests })),
      })),
      g: {
        n: pkgGuest.name.trim(),
        e: pkgGuest.email.trim(),
        p: pkgGuest.phone.trim(),
        c: pkgGuest.country,
      },
    };
    const shareUrl = `${window.location.origin}/${lang}/search?plan=${encodePlan(payload)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 3000);
    } catch {
      window.prompt('Copy this direct payment link:', shareUrl);
    }
  };

  const openWhatsApp = () => {
    const lines = itinerary.slice(0, daysCount).map((item, i) => {
      const names = item.activities.map((act) => {
        const tr = trips.find((x) => x.slug === act.slug);
        return `${tr?.title || 'Trip'} (${act.guests} ${t.guests}: €${activityCost(act)})`;
      });
      return `*Day 0${i + 1}* [${item.date || 'Flexible'}]: ${names.join(' + ')}`;
    });
    const text = `*New Booking Request - The Light House*%0ACountry: ${pkgGuest.country}%0APlan: ${daysCount} ${t.days}%0A${lines.join('%0A')}%0A*Total:* €${calcTotal()}`;
    window.open(`https://wa.me/201036930803?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  const payPackage = async () => {
    setPkgError(null);
    if (!pkgConsent.terms || !pkgConsent.privacy) return setPkgError(t.errTerms);
    const total = calcTotal();
    if (!total || total <= 0) return setPkgError(t.errAmount);
    if (!pkgGuest.name.trim() || (!pkgGuest.phone.trim() && !pkgGuest.email.trim())) return setPkgError(t.errContact);

    setPkgLoading(true);
    try {
      const details = itinerary
        .slice(0, daysCount)
        .filter((d) => d.activities.length > 0)
        .map((item, idx) => {
          const names = item.activities.map((act) => {
            const title = trips.find((x) => x.slug === act.slug)?.title || act.slug;
            return `${title} (${act.guests} Guests)`;
          });
          return `Day ${idx + 1} (${item.date || 'Flexible'}): ${names.join(' + ')}`;
        });
      const firstAct = itinerary.slice(0, daysCount).flatMap((d) => d.activities)[0];
      const firstTitle = trips.find((x) => x.slug === firstAct?.slug)?.title || 'Diving Package';
      await launchGateway({
        amount: total,
        description: `${daysCount}D: ${firstTitle} [PKG-${Date.now().toString().slice(-4)}]`,
        locale: lang,
        bookingType: 'Custom Package',
        customerName: pkgGuest.name.trim(),
        customerEmail: pkgGuest.email.trim(),
        customerWhatsapp: pkgGuest.phone.trim(),
        tripTitle: details.join(' | '),
        tripDate: itinerary[0]?.date || 'Flexible',
        guestsBreakdown: details.join(' | '),
        notes: `Country: ${pkgGuest.country} | ${daysCount} Days Itinerary`,
      });
    } catch (err: unknown) {
      setPkgError(err instanceof Error ? err.message : 'Could not connect to QNB payment gateway.');
      setPkgLoading(false);
    }
  };

  const payDeposit = async (e: React.FormEvent) => {
    e.preventDefault();
    setDepError(null);
    if (!depConsent.terms || !depConsent.privacy) return setDepError(t.errTerms);
    const amount = Number(depData.amount);
    if (!amount || amount <= 0) return setDepError(t.errAmount);

    setDepLoading(true);
    try {
      await launchGateway({
        amount,
        description: `${depData.purpose || 'Direct Dive Center Deposit'} [${depData.ref || `DEP-${Date.now().toString().slice(-4)}`}]`,
        locale: lang,
        bookingType: 'Quick Deposit',
        customerName: depData.name.trim(),
        customerEmail: depData.email.trim(),
        customerWhatsapp: depData.phone.trim(),
        tripTitle: depData.purpose || 'Direct Dive Center Deposit',
        tripDate: 'See Notes / Ref',
        guestsBreakdown: 'Deposit / Balance Payment',
        notes: `Country: ${depData.country}${depData.ref ? ` | Ticket/Ref: ${depData.ref}` : ''}`,
      });
    } catch (err: unknown) {
      setDepError(err instanceof Error ? err.message : 'Payment gateway connection failed.');
      setDepLoading(false);
    }
  };

  const renderCountrySelect = (value: string, onChange: (v: string) => void) => (
    <select value={value} onChange={(e) => onChange(e.target.value)} className={FIELD_STYLE}>
      {COUNTRIES.map((c) => (
        <option key={c} value={c} className="bg-zinc-950 text-white">
          {c}
        </option>
      ))}
    </select>
  );

  const renderTripGrid = (dayIdx: number, actIdx: number, currentSlug?: string) => (
    <div className="pt-3 border-t border-white/10 space-y-4 max-h-96 overflow-y-auto pr-1">
      {Object.entries(grouped).map(([cat, list]) => (
        <div key={cat} className="space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
            {CATS[lang][cat] || cat}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {list.map((tr) => {
              const selected = currentSlug === tr.slug;
              return (
                <button
                  key={tr.slug}
                  type="button"
                  onClick={() => selectTripFromGrid(dayIdx, actIdx, tr.slug)}
                  className={`group text-left rounded-2xl overflow-hidden border transition-all cursor-pointer ${
                    selected
                      ? 'border-cyan-400 ring-2 ring-cyan-400/40 bg-cyan-950/35'
                      : 'border-white/10 hover:border-cyan-400/60 bg-[#0d1428]'
                  }`}
                >
                  <div className="relative w-full h-28 bg-zinc-900">
                    <Image src={tr.img} alt={tr.title} fill sizes="220px" className="object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                    <span className="absolute bottom-2 left-2.5 px-2 py-0.5 rounded-md bg-black/75 text-amber-400 font-black text-xs border border-amber-400/30">
                      €{tr.price}
                    </span>
                    {selected && (
                      <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-cyan-400 text-black font-black text-[10px]">
                        ✓
                      </span>
                    )}
                  </div>
                  <div className="p-2.5">
                    <p className="text-xs font-bold text-white line-clamp-2 leading-snug">{tr.title}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );

  const renderTrustBanner = () => (
    <div className="rounded-2xl bg-gradient-to-br from-blue-950/60 via-[#10193d] to-[#0d1433] border border-blue-400/30 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs sm:text-sm font-bold text-white">Pay with Visa, MasterCard, and Meeza through QNB Network.</p>
        <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">3D Secure Verified</span>
      </div>
      <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-white/10">
        {(['qnb', 'visa', 'mastercard', 'meeza'] as const).map((b) => (
          <div key={b} className={`h-9 px-3 rounded-xl flex items-center justify-center shadow-sm ${b === 'mastercard' ? 'bg-zinc-950 border border-white/15' : 'bg-white'}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/${b}-logo.png`} alt={b.toUpperCase()} className="h-5 w-auto object-contain" />
          </div>
        ))}
      </div>
    </div>
  );

  const renderConsents = (st: { terms: boolean; privacy: boolean }, setSt: (v: { terms: boolean; privacy: boolean }) => void) => (
    <div className="space-y-2.5 text-xs text-zinc-300">
      {(['terms', 'privacy'] as const).map((k) => (
        <label key={k} className="flex items-start gap-2.5 cursor-pointer">
          <input type="checkbox" checked={st[k]} onChange={(e) => setSt({ ...st, [k]: e.target.checked })} className="rounded accent-cyan-500 mt-0.5" />
          <span>{t[k === 'terms' ? 'agreeTerms' : 'agreePrivacy']} <Link href={`/${lang}/${k}`} target="_blank" className="text-cyan-400 underline">{t[k === 'terms' ? 'termsLink' : 'privacyLink']}</Link></span>
        </label>
      ))}
    </div>
  );

  const contactFields = [
    { key: 'name' as const, type: 'text', pkgPh: t.namePh, depLabel: t.guestName, depPh: 'Michael Schmidt' },
    { key: 'email' as const, type: 'email', pkgPh: t.emailPh, depLabel: t.guestEmail, depPh: 'diver@example.com' },
    { key: 'phone' as const, type: 'tel', pkgPh: t.phonePh, depLabel: t.guestPhone, depPh: '+20 100 000 0000' },
  ];

  const fullTitle = `${t.titleStart} ${t.titleHighlight}`;

  return (
    <main className="relative w-full min-h-screen bg-[#040712] text-white pt-32 pb-28 px-4 sm:px-6 antialiased overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildPlanJsonLd(lang, trips, fullTitle, t.subtitle)) }}
      />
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
                <button key={num} type="button" onClick={() => setDaysCount(num)} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${daysCount === num ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25' : 'text-zinc-400 hover:text-white hover:bg-white/5'}`}>
                  {num} {num === 1 ? t.day : t.days}
                </button>
              ))}
            </div>
          </div>

          {pkgError && <div className="mb-6 p-4 rounded-xl bg-red-950/80 border border-red-500/70 text-red-200 text-xs sm:text-sm font-semibold">{pkgError}</div>}

          {trips.length === 0 ? (
            <div className="py-12 text-center text-zinc-400 text-sm">{t.noTrips}</div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 space-y-5">
                {itinerary.slice(0, daysCount).map((item, idx) => {
                  const dayTotal = item.activities.reduce((s, act) => s + activityCost(act), 0);
                  const addKey = `${idx}-add`;
                  const isAddOpen = openPickerKey === addKey;

                  return (
                    <div key={item.day} className="bg-black/50 border border-white/10 hover:border-cyan-500/45 rounded-2xl p-4 sm:p-5 transition-all duration-300 space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
                        <div className="flex items-center gap-3">
                          <span className="px-3 py-1 rounded-lg bg-cyan-500/15 border border-cyan-400/40 text-cyan-300 font-mono font-bold text-xs">
                            {t.dayPrefix} 0{idx + 1}
                          </span>
                          <span className="text-amber-400 font-black text-base">€{dayTotal}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <label className="text-[11px] font-semibold text-zinc-400">{t.dateLabel}:</label>
                          <input
                            type="date"
                            value={item.date}
                            onChange={(e) => setItinerary((p) => p.map((s, i) => (i === idx ? { ...s, date: e.target.value } : s)))}
                            style={{ colorScheme: 'dark' }}
                            className="bg-[#11182d] text-white border border-zinc-700 hover:border-cyan-500 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-cyan-400"
                          />
                        </div>
                      </div>

                      <div className="space-y-4">
                        {item.activities.map((act, aIdx) => {
                          const trip = trips.find((tr) => tr.slug === act.slug) || trips[0];
                          const pickerId = `${idx}-${aIdx}`;
                          const isOpen = openPickerKey === pickerId;

                          return (
                            <div key={pickerId} className="rounded-2xl bg-[#0d1326] border border-white/10 p-3.5 sm:p-4 space-y-3">
                              <div className="flex flex-col sm:flex-row gap-4">
                                <Link href={`/${lang}/services/${trip.slug}`} target="_blank" rel="noopener noreferrer" className="relative w-full sm:w-44 h-36 rounded-xl overflow-hidden bg-zinc-900 shrink-0 border border-white/10 group">
                                  <Image src={trip.img} alt={trip.title} fill sizes="(max-width: 640px) 100vw, 176px" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                                  <span className="absolute bottom-2 left-2.5 text-white font-black text-sm">
                                    €{trip.price} <span className="text-[10px] font-normal text-zinc-300">{t.perPerson}</span>
                                  </span>
                                </Link>

                                <div className="flex-1 flex flex-col justify-between space-y-2.5">
                                  <div className="flex items-start justify-between gap-2">
                                    <div>
                                      <h3 className="text-sm sm:text-base font-bold text-white leading-snug">{trip.title}</h3>
                                      <p className="text-xs text-zinc-400 line-clamp-2 mt-1">{trip.desc || trip.title}</p>
                                    </div>
                                    {item.activities.length > 1 && (
                                      <button
                                        type="button"
                                        title={t.removeTrip}
                                        onClick={() => setItinerary((p) => p.map((slot, i) => (i === idx ? { ...slot, activities: slot.activities.filter((_, j) => j !== aIdx) } : slot)))}
                                        className="px-2.5 py-1 rounded-lg bg-red-950/70 hover:bg-red-900 text-red-300 border border-red-500/30 text-xs font-bold shrink-0 cursor-pointer"
                                      >
                                        ×
                                      </button>
                                    )}
                                  </div>

                                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                                    <div className="flex items-center gap-2 bg-black/60 px-3 py-1 rounded-xl border border-white/10 text-xs">
                                      <span className="text-zinc-400">{t.guests}:</span>
                                      <button type="button" onClick={() => updateActivity(idx, aIdx, { guests: Math.max(1, act.guests - 1) })} className="w-6 h-6 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-cyan-400 font-bold cursor-pointer">-</button>
                                      <span className="text-white font-bold w-4 text-center">{act.guests}</span>
                                      <button type="button" onClick={() => updateActivity(idx, aIdx, { guests: act.guests + 1 })} className="w-6 h-6 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-cyan-400 font-bold cursor-pointer">+</button>
                                    </div>
                                    <span className="text-amber-400 font-black text-sm font-mono">€{activityCost(act)}</span>
                                  </div>

                                  <div className="flex flex-wrap items-center gap-2 pt-1">
                                    <button
                                      type="button"
                                      onClick={() => setOpenPickerKey(isOpen ? null : pickerId)}
                                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500/30 hover:to-blue-500/30 text-cyan-300 border border-cyan-400/40 text-xs font-bold transition cursor-pointer"
                                    >
                                      <span>{isOpen ? t.closeGrid : `${t.changeTrip} ▾`}</span>
                                    </button>
                                    <Link
                                      href={`/${lang}/services/${trip.slug}`}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] text-zinc-200 border border-white/15 text-xs font-bold transition"
                                    >
                                      <span>{t.viewTrip}</span><span>↗</span>
                                    </Link>
                                  </div>
                                </div>
                              </div>

                              {isOpen && renderTripGrid(idx, aIdx, act.slug)}
                            </div>
                          );
                        })}
                      </div>

                      <div className="space-y-3">
                        <button
                          type="button"
                          onClick={() => setOpenPickerKey(isAddOpen ? null : addKey)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/35 text-xs font-bold transition cursor-pointer"
                        >
                          <span>{isAddOpen ? t.closeGrid : t.addSameDay}</span>
                        </button>
                        {isAddOpen && renderTripGrid(idx, -1)}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="lg:col-span-4 bg-black/70 border border-white/10 rounded-2xl p-6 flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-black text-white">{t.summaryTitle}</h3>
                    <p className="text-xs text-zinc-400">{daysCount} {daysCount === 1 ? t.day : t.days} • {t.summarySub}</p>
                  </div>
                  <div className="bg-[#10162b] rounded-2xl p-4 border border-blue-500/25 space-y-2">
                    <div className="flex justify-between text-xs text-zinc-400"><span>{t.duration}:</span><span className="text-white font-semibold">{daysCount} {daysCount === 1 ? t.day : t.days}</span></div>
                    <div className="flex justify-between text-xs text-zinc-400"><span>{t.guests}:</span><span className="text-white font-semibold">{totalGuestsCount()}</span></div>
                    <div className="border-t border-white/10 pt-3 flex items-baseline justify-between"><span className="text-sm font-bold text-zinc-200">{t.total}:</span><span className="text-3xl font-black text-amber-400">€{calcTotal()}</span></div>
                    <p className="text-[11px] text-zinc-400">{t.egpNote}</p>
                  </div>

                  <div className="space-y-2">
                    {contactFields.map((g) => (
                      <input key={g.key} type={g.type} placeholder={g.pkgPh} value={pkgGuest[g.key]} onChange={(e) => setPkgGuest({ ...pkgGuest, [g.key]: e.target.value })} className={FIELD_STYLE} />
                    ))}
                    <div>
                      <label className="block text-[11px] font-semibold text-zinc-400 mb-1">{t.countryPh}</label>
                      {renderCountrySelect(pkgGuest.country, (v) => setPkgGuest({ ...pkgGuest, country: v }))}
                    </div>
                  </div>

                  {renderConsents(pkgConsent, setPkgConsent)}
                  {renderTrustBanner()}
                </div>

                <div className="space-y-2.5">
                  <button type="button" onClick={openWhatsApp} className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl transition text-xs sm:text-sm cursor-pointer">💬 {t.whatsappBtn}</button>
                  <button type="button" onClick={() => { void handleCopyShareLink(); }} className="w-full bg-zinc-900 hover:bg-zinc-800 text-cyan-300 border border-cyan-500/40 font-bold py-3 rounded-xl transition text-xs sm:text-sm cursor-pointer">
                    🔗 {copiedLink ? t.linkCopied : t.copyLinkBtn}
                  </button>
                  <button type="button" disabled={pkgLoading} onClick={() => { void payPackage(); }} className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-black py-4 rounded-xl transition text-xs sm:text-sm shadow-lg shadow-blue-600/30 disabled:opacity-50 cursor-pointer">
                    {pkgLoading ? t.connecting : `${t.payPackageBtn} (€${calcTotal()})`}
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
            {renderTrustBanner()}
          </div>

          {depError && <div className="mb-6 p-4 rounded-xl bg-red-950/80 border border-red-500/70 text-red-200 text-xs sm:text-sm font-semibold">{depError}</div>}

          <form onSubmit={(e) => { void payDeposit(e); }} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {contactFields.map((f) => (
                <div key={f.key}>
                  <label className="block text-xs font-semibold text-zinc-300 mb-1.5">{f.depLabel}</label>
                  <input type={f.type} required placeholder={f.depPh} value={depData[f.key]} onChange={(e) => setDepData({ ...depData, [f.key]: e.target.value })} className={FIELD_STYLE} />
                </div>
              ))}
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">{t.guestCountry}</label>
                {renderCountrySelect(depData.country, (v) => setDepData({ ...depData, country: v }))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">{t.ticketRef}</label>
                <input type="text" placeholder="LHD-884" value={depData.ref} onChange={(e) => setDepData({ ...depData, ref: e.target.value })} className={FIELD_STYLE} />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-zinc-300 mb-1.5">{t.purpose}</label>
                <input type="text" required placeholder={t.purposePh} value={depData.purpose} onChange={(e) => setDepData({ ...depData, purpose: e.target.value })} className={FIELD_STYLE} />
              </div>
            </div>

            <div className="bg-black/40 border border-white/10 rounded-2xl p-4">
              {renderConsents(depConsent, setDepConsent)}
            </div>

            <div className="bg-black/55 border border-white/10 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
                <span className="text-xs text-zinc-400 mr-1 font-medium">{t.quickPresets}</span>
                {['35', '50', '60', '100', '180'].map((p) => (
                  <button key={p} type="button" onClick={() => setDepData({ ...depData, amount: p })} className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${depData.amount === p ? 'bg-cyan-500 text-black shadow-md shadow-cyan-500/30' : 'bg-zinc-900 text-zinc-300 hover:text-white border border-zinc-800'}`}>€{p}</button>
                ))}
              </div>
              <div className="flex items-center gap-3 w-full md:w-auto">
                <div className="relative flex-1 md:w-40">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-400 font-bold text-sm">€</span>
                  <input type="number" required min="1" value={depData.amount} onChange={(e) => setDepData({ ...depData, amount: e.target.value })} className={`${FIELD_STYLE} pl-8 font-black text-lg`} />
                </div>
                <button type="submit" disabled={depLoading} className="px-7 py-3.5 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-black rounded-xl transition shadow-lg shadow-blue-600/30 disabled:opacity-50 whitespace-nowrap text-sm cursor-pointer">
                  {depLoading ? t.connecting : t.payDepositBtn}
                </button>
              </div>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}

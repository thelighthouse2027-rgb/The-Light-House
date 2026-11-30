import { Suspense } from 'react';
import ContactForm from './ContactForm';
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const domain = 'https://www.thelighthousee.com';

  return {
    title: 'Contact Us | The Light House Diving Center Hurghada',
    description: 'Get in touch with The Light House Diving Center at Long Beach Resort, Sahl Hasheesh Road, Hurghada. Book dive trips, PADI courses, and Red Sea safaris.',
    alternates: {
      canonical: `${domain}/${locale}/contact`,
      languages: {
        'en': `${domain}/en/contact`,
        'de': `${domain}/de/contact`,
        'fr': `${domain}/fr/contact`,
        'pl': `${domain}/pl/contact`,
        'x-default': `${domain}/en/contact`,
      },
    },
  };
}

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black" />}>
      <ContactForm />
    </Suspense>
  );
}

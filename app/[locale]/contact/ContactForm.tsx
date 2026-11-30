'use client';
import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';

export default function ContactPage() {
  const t = useTranslations('Contact');
  const searchParams = useSearchParams();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [selectedService, setSelectedService] = useState('');

  useEffect(() => {
    const serviceParam = searchParams.get('service');
    if (serviceParam) {
      if (serviceParam.includes('safari')) {
        setSelectedService('Desert Safari');
      } else if (serviceParam.includes('boat') || serviceParam.includes('day-diving')) {
        setSelectedService('Boat Trip');
      } else {
        setSelectedService('Other Service');
      }
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSuccessMessage('');
    setErrorMessage('');
    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", "fa1cb842-131e-4cff-8891-a9eddc67babc");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      const data = await response.json();

      if (response.ok) {
        setSuccessMessage(t('successMessage'));
        form.reset();
        setSelectedService('');
      } else {
        setErrorMessage("Error: " + (data.message || t('errorMessage')));
      }
    } catch (error) {
      setErrorMessage(t('errorMessage'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const submitButtonText = t('submitBtn');

  return (
    <main className="w-full min-h-[85vh] py-20 px-4 md:px-8 max-w-7xl mx-auto flex flex-col items-center justify-center relative">
      
      {/* رأس الصفحة */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
          {t('title').split(' ')[0]} <span className="text-red-600">{t('title').split(' ').slice(1).join(' ')}</span>
        </h1>
        <p className="text-zinc-400 text-base md:text-lg">
          {t('subtitle')}
        </p>
      </div>

      {/* تخطيط شبكي يجمع الاستمارة وبيانات المركز والخريطة */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* استمارة التواصل */}
        <div className="lg:col-span-7 p-7 md:p-9 rounded-[2rem] bg-zinc-900/40 backdrop-blur-xl border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.4)] relative overflow-hidden group">
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-red-600/10 blur-[80px] rounded-full pointer-events-none transition-all duration-700 group-hover:bg-red-600/20"></div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-zinc-400 mb-2">{t('name')}</label>
                <input 
                  type="text" 
                  name="name" 
                  id="name" 
                  required
                  className="w-full px-5 py-3.5 bg-black/50 border border-white/10 rounded-xl text-white placeholder-zinc-600 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
                  placeholder={t('namePlaceholder')}
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-zinc-400 mb-2">{t('email')}</label>
                <input 
                  type="email" 
                  name="email" 
                  id="email" 
                  required
                  className="w-full px-5 py-3.5 bg-black/50 border border-white/10 rounded-xl text-white placeholder-zinc-600 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
                  placeholder={t('emailPlaceholder')}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-zinc-400 mb-2">{t('phone')}</label>
                <input 
                  type="tel" 
                  name="phone" 
                  id="phone" 
                  required
                  className="w-full px-5 py-3.5 bg-black/50 border border-white/10 rounded-xl text-white placeholder-zinc-600 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
                  placeholder={t('phonePlaceholder')}
                />
              </div>

              <div>
                <label htmlFor="country" className="block text-sm font-medium text-zinc-400 mb-2">{t('country')}</label>
                <input 
                  type="text" 
                  name="country" 
                  id="country" 
                  required
                  className="w-full px-5 py-3.5 bg-black/50 border border-white/10 rounded-xl text-white placeholder-zinc-600 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
                  placeholder={t('countryPlaceholder')}
                />
              </div>
            </div>

            <div>
              <label htmlFor="service" className="block text-sm font-medium text-zinc-400 mb-2">{t('service')}</label>
              <select 
                name="service" 
                id="service"
                required
                value={selectedService}
                onChange={(e) => setSelectedService(e.target.value)}
                className="w-full px-5 py-3.5 bg-black border border-white/10 rounded-xl text-white focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all cursor-pointer"
              >
                <option value="" disabled>{t('selectService')}</option>
                <option value="Desert Safari">{t('safari')}</option>
                <option value="Boat Trip">{t('boat')}</option>
                <option value="City Tour">{t('city')}</option>
                <option value="Other Service">{t('other')}</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-zinc-400 mb-2">{t('message')}</label>
              <textarea 
                name="message" 
                id="message" 
                rows={4} 
                className="w-full px-5 py-3.5 bg-black/50 border border-white/10 rounded-xl text-white placeholder-zinc-600 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all resize-none"
                placeholder={t('messagePlaceholder')}
              ></textarea>
            </div>

            {successMessage && (
              <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-sm font-medium flex items-center gap-2">
                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                {successMessage}
              </div>
            )}

            {errorMessage && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm font-medium flex items-center gap-2">
                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                {errorMessage}
              </div>
            )}

            <button 
              type="submit" 
              disabled={isSubmitting}
              title={String(submitButtonText)}
              aria-label={String(submitButtonText)}
              className="w-full mt-2 px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(220,38,38,0.4)] hover:shadow-[0_0_30px_rgba(220,38,38,0.6)] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  {t('sending')}
                </>
              ) : (
                submitButtonText
              )}
            </button>
          </form>
        </div>

        {/* كارت معلومات المركز والخريطة المضمنة */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* كارت تفاصيل الاتصال المباشر */}
          <div className="p-7 rounded-[2rem] bg-zinc-900/40 backdrop-blur-xl border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.4)] text-start">
            <h2 className="text-xl font-bold text-white mb-5 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
              The Light House Diving Center
            </h2>

            <div className="space-y-4 text-sm text-zinc-300">
              <div className="flex items-start gap-3">
                <span className="text-red-500 text-lg mt-0.5 shrink-0">📍</span>
                <div>
                  <p className="font-semibold text-white">Location</p>
                  <p className="text-zinc-400 text-xs leading-relaxed">
                    Long Beach Resort, Sahl Hasheesh Road, Hurghada, Red Sea Governorate, Egypt
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-red-500 text-lg mt-0.5 shrink-0">📞</span>
                <div>
                  <p className="font-semibold text-white">Direct & WhatsApp</p>
                  <a 
                    href="https://wa.me/201036930803" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-cyan-400 hover:underline font-mono text-xs"
                  >
                    +20 103 693 0803
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-red-500 text-lg mt-0.5 shrink-0">⏰</span>
                <div>
                  <p className="font-semibold text-white">Operating Hours</p>
                  <p className="text-zinc-400 text-xs">
                    Everyday: 08:30 AM – 05:00 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-white/5 flex items-center justify-between">
              <a
                href="https://maps.app.goo.gl/Tga72jbAFuDDgFJW7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-red-400 hover:text-red-300 transition-colors"
              >
                <span>Open in Google Maps</span>
                <span className="rtl:rotate-180">→</span>
              </a>
            </div>
          </div>

          {/* خريطة جوجل التفاعلية المضمنة */}
          <div className="w-full h-[280px] rounded-[2rem] overflow-hidden border border-white/10 shadow-xl bg-zinc-950 relative">
            <iframe
              title="The Light House Diving Center Google Map"
              src="https://maps.google.com/maps?q=27.0858,33.8647&hl=en&z=15&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(0.15) contrast(1.1)' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>

      </div>

    </main>
  );
}

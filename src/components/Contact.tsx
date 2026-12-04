import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Send, Phone, Mail, MapPin, ChevronDown, FileText } from 'lucide-react';
import { t } from '../i18n/texts';
import { BUSINESS } from '../data/business';
import { submitForm } from '../lib/forms';
import { Honeypot, PrivacyNote, inputClass, labelClass } from './FormParts';

// Second line of the H1, matched to the chosen service. The prerendered page (no ?service=)
// and any service not listed here show the universal 'co potřebujete'.
const TITLE_BY_SERVICE: Record<string, string> = {
  website: 'contact.title.website',
  ecommerce: 'contact.title.ecommerce',
  database: 'contact.title.database',
  ai: 'contact.title.ai',
  diagnostics: 'contact.title.hardware',
  cleaning: 'contact.title.hardware',
  'windows-install': 'contact.title.hardware',
  'hardware-upgrade': 'contact.title.hardware',
  'virus-removal': 'contact.title.hardware',
  backup: 'contact.title.hardware',
  'custom-build': 'contact.title.customBuild',
  'corporate-onboarding': 'contact.title.corporate',
  'corporate-pc-setup': 'contact.title.corporate',
};

const SERVICE_OPTIONS = [
  { value: '', labelKey: 'contact.form.service.select' },
  { value: 'website', labelKey: 'contact.form.service.website' },
  { value: 'ecommerce', labelKey: 'contact.form.service.ecommerce' },
  { value: 'database', labelKey: 'contact.form.service.database' },
  { value: 'ai', labelKey: 'contact.form.service.ai' },
  { value: 'diagnostics', labelKey: 'contact.form.service.diagnostics' },
  { value: 'cleaning', labelKey: 'contact.form.service.cleaning' },
  { value: 'windows-install', labelKey: 'contact.form.service.windowsInstall' },
  { value: 'hardware-upgrade', labelKey: 'contact.form.service.hardwareUpgrade' },
  { value: 'virus-removal', labelKey: 'contact.form.service.virusRemoval' },
  { value: 'backup', labelKey: 'contact.form.service.backup' },
  { value: 'custom-build', labelKey: 'contact.form.service.custom' },
  { value: 'corporate-onboarding', labelKey: 'contact.form.service.corpOnboarding' },
  { value: 'corporate-pc-setup', labelKey: 'contact.form.service.corpPcSetup' },
  { value: 'consultation', labelKey: 'contact.form.service.consultation' },
];

const EMPTY_FORM = { name: '', email: '', phone: '', service: '', message: '' };

const Contact: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [honeypot, setHoneypot] = useState(false);

  // Service cards on the Services page link here as /kontakt?service=<id> so the select arrives
  // pre-filled. Applied after mount, not in the initial state, so the first render matches the
  // prerendered HTML (which has no query string).
  const requestedService = searchParams.get('service') ?? '';
  useEffect(() => {
    if (requestedService && SERVICE_OPTIONS.some((opt) => opt.value === requestedService)) {
      setFormData((prev) => ({ ...prev, service: requestedService }));
    }
  }, [requestedService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    const serviceLabel = SERVICE_OPTIONS.find((o) => o.value === formData.service && o.value)?.labelKey;
    const result = await submitForm(
      `Nová zpráva od ${formData.name} – Smooth Development`,
      { ...formData, service: serviceLabel ? t(serviceLabel) : '' },
      honeypot,
    );
    setStatus(result);
    if (result === 'success') setFormData(EMPTY_FORM);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="min-h-dvh bg-[#030712] pt-28 pb-16 relative overflow-hidden">
      <div className="orb absolute top-0 left-1/3 w-[400px] h-[400px] bg-violet-600/15 animate-glow-pulse" />
      <div className="orb absolute bottom-0 right-0 w-[300px] h-[300px] bg-cyan-500/10 animate-pulse-slow" style={{ animationDelay: '2s' }} />

      <div className="max-w-6xl mx-auto px-5 sm:px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start mt-4 sm:mt-8">

          {/* Left: contact + billing details */}
          <div>
            <h1 className="text-[clamp(2.2rem,8vw,64px)] font-black mb-5 leading-none tracking-tightest font-display">
              <span className="text-white">{t('contact.title.ready')}</span>
              <br />
              <span className="text-gradient">{t(TITLE_BY_SERVICE[formData.service] ?? 'contact.title.project')}</span>
            </h1>

            <p className="text-base sm:text-lg text-gray-400 mb-8 leading-relaxed">{t('contact.subtitle')}</p>

            <h2 className="sr-only">Kontakt</h2>
            <div className="space-y-3">
              <a href={BUSINESS.phoneHref} className="flex items-center gap-4 p-4 rounded-xl glass-hover group">
                <div className="w-10 h-10 rounded-xl bg-violet-500/10 text-violet-400 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 uppercase tracking-wider mb-0.5">{t('contact.phone')}</div>
                  <div className="text-white font-medium text-sm">{BUSINESS.phone}</div>
                </div>
              </a>

              <a href={`mailto:${BUSINESS.email}`} className="flex items-center gap-4 p-4 rounded-xl glass-hover group">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-200">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-gray-400 uppercase tracking-wider mb-0.5">{t('contact.email')}</div>
                  <div className="text-white font-medium text-sm">{BUSINESS.email.split('@')[0]}@<wbr /><span className="whitespace-nowrap">{BUSINESS.email.split('@')[1]}</span></div>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 rounded-xl glass-hover">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 uppercase tracking-wider mb-0.5">{t('contact.location')}</div>
                  <div className="text-white font-medium text-sm">{t('contact.location.value')}</div>
                  <div className="text-gray-400 text-xs mt-0.5">{t('contact.location.note')}</div>
                </div>
              </div>
            </div>

            {/* Billing details — kept visually separate from the ways to get in touch. */}
            <div className="mt-8 p-5 rounded-xl border border-white/[0.07] bg-white/[0.02]">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-white uppercase tracking-wider mb-3">
                <FileText className="w-4 h-4 text-gray-400" aria-hidden="true" />
                {t('contact.billing.title')}
              </h2>
              <address className="not-italic text-sm text-gray-300 leading-relaxed">
                {BUSINESS.owner}
                <br />
                IČO: {BUSINESS.ico}
                <br />
                Sídlo: {BUSINESS.seat}
              </address>
              <p className="text-xs text-gray-400 mt-3 leading-relaxed">
                {BUSINESS.registration} {BUSINESS.vat}
                <br />
                {t('contact.billing.seatNote')}
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <div
            className="relative rounded-2xl p-5 sm:p-8"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center py-16 gap-4" role="status" aria-live="polite">
                <div className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.3), rgba(34,211,238,0.2))', border: '1px solid rgba(139,92,246,0.4)' }}>
                  <svg className="w-8 h-8 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-white font-semibold text-lg font-display text-center">{t('contact.form.success')}</p>
                <button onClick={() => setStatus('idle')} className="text-sm text-gray-400 hover:text-violet-300 transition-colors underline underline-offset-4">
                  {t('contact.form.again')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="sr-only">Kontaktní formulář</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className={labelClass}>{t('contact.form.name')} *</label>
                    <input type="text" id="name" name="name" required autoComplete="name" value={formData.name} onChange={handleChange} className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="email" className={labelClass}>{t('contact.form.email')} *</label>
                    <input type="email" id="email" name="email" required autoComplete="email" value={formData.email} onChange={handleChange} className={inputClass} placeholder="vas@email.cz" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className={labelClass}>{t('contact.form.phone')}</label>
                    <input type="tel" id="phone" name="phone" autoComplete="tel" value={formData.phone} onChange={handleChange} className={inputClass} placeholder="+420 …" />
                  </div>
                  <div>
                    <label htmlFor="service" className={labelClass}>{t('contact.form.service')}</label>
                    <div className="relative">
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className={`${inputClass} appearance-none pr-10 ${formData.service ? '' : 'text-gray-400'}`}
                      >
                        {SERVICE_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value} className="bg-[#0d0a1a] text-white">
                            {t(opt.labelKey)}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-violet-400" aria-hidden="true" />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className={labelClass}>{t('contact.form.message')} *</label>
                  <textarea id="message" name="message" required rows={5} value={formData.message} onChange={handleChange} className={inputClass + ' resize-none'} placeholder={t('contact.form.message.placeholder')} />
                </div>

                <Honeypot checked={honeypot} onChange={setHoneypot} />

                {status === 'error' && (
                  <p className="text-red-400 text-sm text-center" role="alert">{t('contact.form.error')}</p>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  aria-busy={status === 'sending'}
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-xl text-sm font-medium uppercase tracking-wide text-white transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.98]"
                  style={{ background: 'linear-gradient(135deg, #7c3aed, #6d28d9)', boxShadow: '0 0 0 1px rgba(139,92,246,0.3)' }}
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{status === 'sending' ? 'Odesílám…' : t('contact.form.send')}</span>
                </button>

                <PrivacyNote />
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

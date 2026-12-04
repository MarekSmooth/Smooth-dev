import React, { useState } from 'react';
import { Gauge, Smartphone, Search, MapPin, CalendarCheck, Send } from 'lucide-react';
import { t } from '../i18n/texts';
import { usePageSEO } from '../lib/useSEO';
import { PATHS } from '../routes';
import { submitForm } from '../lib/forms';
import { Honeypot, PrivacyNote, inputClass, labelClass } from '../components/FormParts';

const AUDIT_ITEMS = [
  { icon: Gauge, n: 1 },
  { icon: Smartphone, n: 2 },
  { icon: Search, n: 3 },
  { icon: MapPin, n: 4 },
  { icon: CalendarCheck, n: 5 },
];

const EMPTY_FORM = { name: '', company: '', web: '', contact: '' };

const AuditPage: React.FC = () => {
  usePageSEO(PATHS.audit);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [honeypot, setHoneypot] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    const result = await submitForm(
      `Žádost o audit webu: ${formData.web} – Smooth Development`,
      { ...formData, form: 'Audit webu zdarma' },
      honeypot,
    );
    setStatus(result);
    if (result === 'success') setFormData(EMPTY_FORM);
  };

  return (
    <section className="bg-[#030712] pt-28 pb-20 px-5 sm:px-6 relative overflow-hidden">
      <div className="orb absolute top-0 left-1/3 w-[400px] h-[400px] bg-violet-600/15 animate-glow-pulse" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-widest text-violet-300 mb-4">{t('audit.badge')}</p>
          <h1 className="text-[clamp(2.2rem,8vw,64px)] font-black mb-5 leading-none tracking-tightest font-display">
            <span className="text-white">{t('audit.title.line1')} </span>
            <span className="text-gradient">{t('audit.title.line2')}</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">{t('audit.subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-16 items-start mt-12">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white font-display mb-5">{t('audit.what.title')}</h2>
            <ol className="space-y-3">
              {AUDIT_ITEMS.map(({ icon: Icon, n }) => (
                <li key={n} className="flex gap-4 p-4 rounded-xl border border-white/[0.07] bg-white/[0.02]">
                  <div className="w-10 h-10 rounded-xl bg-violet-500/10 text-violet-300 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">
                      <span className="text-violet-300 mr-1.5">{n}.</span>
                      {t(`audit.item${n}.title`)}
                    </h3>
                    <p className="text-sm text-gray-400 leading-relaxed mt-0.5">{t(`audit.item${n}.text`)}</p>
                  </div>
                </li>
              ))}
            </ol>

            <h2 className="text-xl sm:text-2xl font-bold text-white font-display mt-10 mb-3">{t('audit.how.title')}</h2>
            <p className="text-gray-300 leading-relaxed">{t('audit.how.text')}</p>
          </div>

          <div
            id="formular"
            className="relative rounded-2xl p-5 sm:p-8 lg:sticky lg:top-24"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
          >
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center py-12 gap-4 text-center" role="status" aria-live="polite">
                <div className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.3), rgba(34,211,238,0.2))', border: '1px solid rgba(139,92,246,0.4)' }}>
                  <svg className="w-8 h-8 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-white font-semibold text-lg font-display">{t('audit.form.success')}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-xl font-bold text-white font-display">{t('audit.form.title')}</h2>
                <div>
                  <label htmlFor="audit-web" className={labelClass}>{t('audit.form.web')} *</label>
                  <input id="audit-web" name="web" type="text" inputMode="url" autoComplete="url" required value={formData.web} onChange={handleChange} className={inputClass} placeholder="www.vasefirma.cz" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="audit-name" className={labelClass}>{t('audit.form.name')} *</label>
                    <input id="audit-name" name="name" type="text" autoComplete="name" required value={formData.name} onChange={handleChange} className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="audit-company" className={labelClass}>{t('audit.form.company')}</label>
                    <input id="audit-company" name="company" type="text" autoComplete="organization" value={formData.company} onChange={handleChange} className={inputClass} />
                  </div>
                </div>
                <div>
                  <label htmlFor="audit-contact" className={labelClass}>{t('audit.form.contact')} *</label>
                  <input id="audit-contact" name="contact" type="text" autoComplete="email" required value={formData.contact} onChange={handleChange} className={inputClass} />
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
                  <span>{status === 'sending' ? 'Odesílám…' : t('audit.form.submit')}</span>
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

export default AuditPage;

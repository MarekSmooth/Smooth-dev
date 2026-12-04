import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { t } from '../i18n/texts';
import { PATHS } from '../routes';

// Homepage pointer to /audit-webu — the page linked from sales calls.
const AuditTeaser: React.FC = () => (
  <section className="bg-[#030712] px-5 sm:px-6 py-16 sm:py-20">
    <div className="max-w-6xl mx-auto rounded-2xl p-6 sm:p-10 border border-violet-500/25 bg-gradient-to-br from-violet-600/15 to-cyan-500/5 flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
      <div className="flex-1">
        <h2 className="text-2xl sm:text-3xl font-black font-display text-white leading-tight mb-2">{t('audit.cta.home')}</h2>
        <p className="text-gray-300 leading-relaxed">{t('audit.cta.homeText')}</p>
      </div>
      <Link to={PATHS.audit} className="btn-gradient group rounded-md inline-flex justify-center items-center gap-2 flex-shrink-0">
        <span>{t('hero.cta.start')}</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" aria-hidden="true" />
      </Link>
    </div>
  </section>
);

export default AuditTeaser;

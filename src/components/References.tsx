import React from 'react';
import { Quote } from 'lucide-react';
import { t } from '../i18n/texts';
import { references } from '../data/references';

const References: React.FC = () => {
  if (references.length === 0) return null;

  return (
    <section className="bg-[#030712] py-20 sm:py-24 px-5 sm:px-6" aria-labelledby="references-heading">
      <div className="max-w-6xl mx-auto">
        <h2 id="references-heading" className="text-3xl sm:text-4xl md:text-5xl font-black leading-none tracking-tightest font-display text-white mb-3">
          {t('references.title')}
        </h2>
        <p className="text-gray-400 mb-10">{t('references.subtitle')}</p>

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {references.map((ref) => (
            <li key={ref.company + ref.name} className="rounded-2xl p-6 border border-white/[0.07] bg-white/[0.03] flex flex-col">
              <Quote className="w-6 h-6 text-violet-400 mb-4" aria-hidden="true" />
              <blockquote className="text-gray-200 leading-relaxed flex-1">„{ref.quote}“</blockquote>
              <div className="flex items-center gap-3 mt-6">
                {ref.logo && (
                  <img src={ref.logo} alt="" width={48} height={48} loading="lazy" decoding="async" className="w-12 h-12 rounded-full object-cover" />
                )}
                <div className="text-sm">
                  <div className="text-white font-semibold">{ref.name}</div>
                  <div className="text-gray-400">
                    {ref.role ? `${ref.role}, ` : ''}
                    {ref.url ? (
                      <a href={ref.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">
                        {ref.company}
                      </a>
                    ) : (
                      ref.company
                    )}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default References;

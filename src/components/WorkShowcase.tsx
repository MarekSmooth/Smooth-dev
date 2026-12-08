import React from 'react';
import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { t } from '../i18n/texts';
import { portfolioImage } from '../lib/images';
import { SPRING_SNAPPY } from '../lib/motion';
import { portfolioProjects } from '../data/projects';

const WorkShowcase: React.FC = () => {
  // One of each kind: web, e-shop, system, AI.
  const featured = portfolioProjects.slice(0, 4);

  return (
    <section className="bg-[#030712] py-20 sm:py-28 px-5 sm:px-6 relative overflow-hidden">
      <div className="orb absolute bottom-0 right-0 w-[450px] h-[450px] bg-violet-600/10 animate-glow-pulse" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div
          className="mb-12 sm:mb-16 max-w-2xl"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black leading-none tracking-tightest font-display text-white mb-4">
            {t('work.title')}
          </h2>
          <p className="text-base sm:text-lg text-gray-400 leading-relaxed">
            {t('work.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {featured.map((project, i) => {
            const isClickable = project.url !== '#';
            const domain = isClickable ? project.url.replace(/^https?:\/\//, '').replace(/^www\./, '') : '';
            return (
              <m.div
                key={i}
                className={`group relative rounded-2xl overflow-hidden${isClickable ? ' cursor-pointer' : ' cursor-default'}`}
                style={{
                  background: '#0a0a12',
                  border: '1px solid rgba(255,255,255,0.08)',
                  display: 'grid',
                  gridTemplateRows: '40px 200px auto',
                }}
                onClick={isClickable ? () => window.open(project.url, '_blank', 'noopener,noreferrer') : undefined}
                whileHover={isClickable ? { y: -4, transition: SPRING_SNAPPY } : {}}
              >
                {/* Browser chrome */}
                <div className="flex items-center gap-1.5 px-3.5 py-2.5 border-b border-white/[0.06]" style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400/50" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/50" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-400/50" />
                  <div className="flex-1 mx-2 px-3 py-1 rounded-md text-center truncate" style={{ background: 'rgba(0,0,0,0.3)' }}>
                    <span className="text-[11px] text-gray-400">{domain}</span>
                  </div>
                  {isClickable && <ExternalLink className="w-3.5 h-3.5 text-gray-400 group-hover:text-violet-400 transition-colors flex-shrink-0" />}
                </div>

                {/* Screenshot */}
                <div className="relative overflow-hidden">
                  <img
                    {...portfolioImage(project.image)}
                    sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw"
                    alt={t(project.titleKey)}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Content */}
                <div className="p-5">
                  {project.kind && (
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-violet-300 mb-2">{project.kind}</p>
                  )}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.tags.slice(0, 3).map((tag, ti) => (
                      <span key={ti} className={`px-2.5 py-1 rounded-full text-[11px] font-medium border ${project.tagColor}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-white font-display">
                    {t(project.titleKey)}
                  </h3>
                </div>

                {isClickable && (
                  <div
                    className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{ boxShadow: 'inset 0 0 0 1px rgba(139,92,246,0.3)' }}
                  />
                )}
              </m.div>
            );
          })}
        </div>

        <div
          className="flex justify-center"
        >
          <Link to="/realizace" className="btn-outline group rounded-md inline-flex">
            <span>{t('work.cta')}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WorkShowcase;

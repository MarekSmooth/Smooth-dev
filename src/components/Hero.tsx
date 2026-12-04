import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { t } from '../i18n/texts';
import { PATHS } from '../routes';
import ShaderBackground from './ShaderBackground';

const TRUST_KEYS = ['hero.trust.it', 'hero.trust.projects', 'hero.trust.response'];

const Hero: React.FC = () => (
  // svh (small viewport height), not dvh — dvh recalculates the moment the mobile browser's
  // address bar starts collapsing on the user's first scroll touch, which resizes this section
  // mid-gesture. svh stays fixed to the smallest possible viewport.
  <section className="min-h-svh flex items-center bg-[#030712] pt-24 pb-12 md:pb-16 relative overflow-hidden">
    <ShaderBackground className="absolute inset-0 w-full h-full opacity-90 sm:opacity-70" />

    {/* Gradient overlays — keep the shader visible up top, guarantee text contrast lower down */}
    <div
      className="absolute inset-0"
      style={{
        background:
          'linear-gradient(to bottom, rgba(3,7,18,0.88) 0%, rgba(3,7,18,0.3) 30%, rgba(3,7,18,0.55) 55%, rgba(3,7,18,0.96) 100%)',
      }}
    />

    <div className="orb absolute top-1/4 -left-20 w-[400px] h-[400px] bg-violet-600/20 animate-glow-pulse" />
    <div className="orb absolute bottom-0 right-0 w-[300px] h-[300px] bg-cyan-500/10 animate-pulse-slow" style={{ animationDelay: '2s' }} />

    <div
      className="absolute inset-0 opacity-[0.03]"
      style={{
        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
      }}
    />

    <div className="max-w-6xl mx-auto px-5 sm:px-6 w-full relative z-10">
      <div className="max-w-4xl">
        {/* Pure CSS sizing, so the prerendered HTML and the hydrated page look identical. The
            second line is long, so it wraps naturally on phones instead of being forced onto one row. */}
        <h1 className="font-black mb-5 sm:mb-7 leading-[1.08] tracking-tightest font-display text-[clamp(2rem,6.2vw,4.25rem)] text-balance">
          <span className="text-white block">{t('hero.title.line1')}</span>
          <span className="text-gradient block">{t('hero.title.line2')}</span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-8 sm:mb-10 max-w-2xl leading-relaxed">
          {t('hero.subtitle')}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-7 sm:mb-8">
          <Link
            to={PATHS.contact}
            className="btn-gradient group justify-center sm:justify-start rounded-md"
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <span>{t('hero.cta.consult')}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
          <Link
            to={PATHS.services}
            className="btn-outline group justify-center sm:justify-start rounded-md"
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <span>{t('hero.cta.services')}</span>
          </Link>
        </div>

        {/* Trust line — replaces the former three-number stats block */}
        {/* A bullet before every item (not separators between them), so the line wraps cleanly on phones. */}
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm sm:text-base text-gray-300">
          {TRUST_KEYS.map((key) => (
            <li key={key} className="flex items-center gap-2">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-violet-400 flex-shrink-0" />
              <span>{t(key)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Hero;

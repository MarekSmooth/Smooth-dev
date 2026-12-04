import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Check, ChevronRight } from 'lucide-react';
import { t } from '../i18n/texts';
import { usePageSEO } from '../lib/useSEO';
import { PATHS } from '../routes';
import { SERVICE_PAGES, PRICE_DISCLAIMER, findServicePage, type ServicePage } from '../data/servicePages';
import { hardwareServices } from '../data/services';
import NotFoundPage from './NotFoundPage';

const H2 = 'text-xl sm:text-2xl font-bold text-white font-display mb-4';
const CARD = 'rounded-2xl p-6 sm:p-7 bg-white/[0.03] border border-white/[0.07]';
const PROCESS_STEPS = [1, 2, 3, 4, 5, 6, 7];

const CheckList: React.FC<{ items: string[] }> = ({ items }) => (
  <ul className="space-y-3">
    {items.map((item) => (
      <li key={item} className="flex gap-3 text-gray-300 leading-relaxed">
        <Check className="w-5 h-5 text-violet-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const PriceList: React.FC = () => (
  <ul className="divide-y divide-white/[0.07]">
    {hardwareServices.map((s) => (
      <li key={s.id} className="py-3 first:pt-0 last:pb-0">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
          <h3 className="text-white font-semibold">{t(s.titleKey)}</h3>
          <span className="text-sm font-semibold text-orange-300 sm:text-right">{t(s.priceKey)}</span>
        </div>
        <p className="text-sm text-gray-400 leading-relaxed mt-1">{t(s.descriptionKey)}</p>
      </li>
    ))}
  </ul>
);

const ServiceDetail: React.FC<{ page: ServicePage }> = ({ page }) => {
  usePageSEO(page.path);
  const contactHref = `${PATHS.contact}?service=${page.contactService}`;
  const others = SERVICE_PAGES.filter((p) => p.path !== page.path);

  return (
    <section className="bg-[#030712] pt-24 sm:pt-28 pb-20 px-5 sm:px-6 relative overflow-hidden">
      <div className="orb absolute top-0 right-0 w-[500px] h-[400px] bg-violet-600/10 animate-glow-pulse" />

      <div className="max-w-5xl mx-auto relative z-10">
        <nav aria-label="Drobečková navigace" className="mb-6 sm:mb-8">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-gray-400">
            <li><Link to={PATHS.home} className="hover:text-white">Úvod</Link></li>
            <li aria-hidden="true"><ChevronRight className="w-3.5 h-3.5" /></li>
            <li><Link to={PATHS.services} className="hover:text-white">Služby</Link></li>
            <li aria-hidden="true"><ChevronRight className="w-3.5 h-3.5" /></li>
            <li aria-current="page" className="text-gray-300">{page.name}</li>
          </ol>
        </nav>

        <h1 className="text-[clamp(2rem,6.5vw,3.75rem)] font-black leading-[1.08] tracking-tightest font-display text-white mb-5 text-balance">
          {page.h1}
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed max-w-3xl mb-8">{page.lead}</p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-14">
          <Link to={contactHref} className="btn-gradient group justify-center rounded-md" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span>{t('services.cta')}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
          {!page.priceList && (
            <Link to={PATHS.audit} className="btn-outline justify-center rounded-md" style={{ display: 'flex', alignItems: 'center' }}>
              <span>{t('hero.cta.start')}</span>
            </Link>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-2 mb-4">
          <div className={CARD}>
            <h2 className={H2}>Pro koho to je</h2>
            <CheckList items={page.forWhom} />
          </div>
          {page.priceList ? (
            <div className={CARD}>
              <h2 className={H2}>Web i počítače od jednoho člověka</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Kromě servisu počítačů dělám i weby, e-shopy a systémy na míru. Nemusíte tak shánět zvlášť
                ajťáka a zvlášť webaře.
              </p>
              <Link to={SERVICE_PAGES[0].path} className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-300 hover:text-violet-200">
                Tvorba webu
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className={CARD}>
              <h2 className={H2}>{page.getTitle}</h2>
              <CheckList items={page.get} />
            </div>
          )}
        </div>

        {page.priceList && (
          <div className={`${CARD} mb-14`}>
            <h2 className={H2}>{page.getTitle}</h2>
            <PriceList />
            <div className="mt-5 pt-4 border-t border-white/[0.07] space-y-1.5 text-sm text-gray-400 leading-relaxed">
              <p>{page.priceNote}</p>
              <p>{page.priceDisclaimer ?? PRICE_DISCLAIMER}</p>
            </div>
          </div>
        )}

        {/* IT servis has its prices in the list above, so no separate price card. */}
        {!page.priceList && (
          <div className={`${CARD} mb-14 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8`}>
            <div className="flex-shrink-0">
              <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Cena</p>
              <p className="text-2xl font-bold text-white font-display">{page.price}</p>
            </div>
            <div className="space-y-1.5">
              <p className="text-gray-300 leading-relaxed">{page.priceNote}</p>
              <p className="text-sm text-gray-400 leading-relaxed">{page.priceDisclaimer ?? PRICE_DISCLAIMER}</p>
            </div>
          </div>
        )}

        {!page.priceList && (
          <div className="mb-14">
            <h2 className={H2}>{t('process.title')}</h2>
            <ol className="grid gap-3 sm:grid-cols-2">
              {PROCESS_STEPS.map((n) => (
                <li key={n} className="flex gap-4 rounded-xl p-4 bg-white/[0.02] border border-white/[0.06]">
                  <span className="text-violet-300 font-bold font-display tabular-nums">{String(n).padStart(2, '0')}</span>
                  <div>
                    <h3 className="text-white font-semibold">{t(`process.step${n}.title`)}</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{t(`process.step${n}.description`)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )}

        <div className="rounded-2xl p-6 sm:p-8 mb-14 border border-violet-500/25 bg-violet-500/[0.06]">
          <h2 className="text-xl sm:text-2xl font-bold text-white font-display mb-2">{t('finalcta.title')}</h2>
          <p className="text-gray-300 leading-relaxed mb-5">{t('finalcta.subtitle')}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to={contactHref} className="btn-gradient group justify-center rounded-md" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span>{t('finalcta.cta')}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            {!page.priceList && (
              <Link to={PATHS.audit} className="btn-outline justify-center rounded-md" style={{ display: 'flex', alignItems: 'center' }}>
                <span>{t('hero.cta.start')}</span>
              </Link>
            )}
          </div>
        </div>

        <nav aria-labelledby="other-services">
          <h2 id="other-services" className={H2}>Další služby</h2>
          <ul className="flex flex-wrap gap-2">
            {others.map((p) => (
              <li key={p.path}>
                <Link to={p.path} className="inline-flex px-4 py-2.5 rounded-full text-sm text-gray-300 border border-white/10 hover:text-white hover:border-white/25 transition-colors">
                  {p.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to={PATHS.services} className="inline-flex px-4 py-2.5 rounded-full text-sm text-violet-300 border border-violet-500/30 hover:text-white transition-colors">
                Všechny služby
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </section>
  );
};

/** One component for every /sluzby/<slug> route; content comes from data/servicePages.ts. */
const ServiceDetailPage: React.FC = () => {
  const page = findServicePage(useLocation().pathname.replace(/\/$/, ''));
  return page ? <ServiceDetail page={page} /> : <NotFoundPage />;
};

export default ServiceDetailPage;

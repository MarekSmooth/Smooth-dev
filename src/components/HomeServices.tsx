import React from 'react';
import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import { ArrowRight, Wrench } from 'lucide-react';
import { t } from '../i18n/texts';
import { SPRING_SNAPPY } from '../lib/motion';
import { softwareServices } from '../data/services';
import { SERVICE_PAGES } from '../data/servicePages';

const detailPathFor = (id: string) => SERVICE_PAGES.find((p) => p.contactService === id && !p.priceList)?.path ?? '/sluzby';
const IT_SERVICE_PATH = SERVICE_PAGES.find((p) => p.priceList)?.path ?? '/sluzby';


// Homepage teaser for /sluzby — development leads (four cards, full color, first), IT/hardware
// service trails as a single clearly-labeled "also available" card. Deliberately not a second
// copy of the full service catalog: that already lives on /sluzby, this just signals it exists.
const HomeServices: React.FC = () => {

  return (
    <section className="bg-[#030712] py-20 sm:py-28 px-5 sm:px-6 relative overflow-hidden">
      <div className="orb absolute top-0 right-1/4 w-[400px] h-[400px] bg-violet-600/10 animate-pulse-slow" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div
          className="mb-10 sm:mb-14 max-w-2xl"
        >
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-black leading-none tracking-tightest font-display text-white mb-4"
          >
            {t('home.services.title')}
          </h2>
          <p
            className="text-base sm:text-lg text-gray-400 leading-relaxed"
          >
            {t('home.services.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-8">
          {softwareServices.map((service) => (
            <m.div
              key={service.id}
              className="relative overflow-hidden rounded-2xl p-5"
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
              whileHover={{ y: -3, transition: SPRING_SNAPPY }}
            >
              <div className={`w-10 h-10 rounded-xl ${service.iconBg} flex items-center justify-center ${service.iconColor} mb-4`}>
                {service.icon}
              </div>
              <h3 className="text-sm font-semibold text-white mb-1.5 font-display">
                {/* Stretched link: the whole card is clickable, the accessible name stays the title. */}
                <Link to={detailPathFor(service.id)} className="after:absolute after:inset-0 hover:text-violet-200">{t(service.titleKey)}</Link>
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">{t(service.descriptionKey)}</p>
            </m.div>
          ))}

          {/* IT/hardware service — same card anatomy, warm palette, explicit "also available"
              badge so it reads as a bonus offering, not a fifth equal-weight core service. */}
          <m.div
            className="relative overflow-hidden rounded-2xl p-5 col-span-2 sm:col-span-1"
            style={{ background: 'rgba(251,146,60,0.04)', border: '1px solid rgba(251,146,60,0.2)' }}
            whileHover={{ y: -3, transition: SPRING_SNAPPY }}
          >
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400">
                <Wrench className="w-5 h-5" />
              </div>
              <span
                className="inline-flex items-center px-2 py-0.5 text-[9px] font-medium tracking-widest uppercase rounded-full flex-shrink-0"
                style={{ border: '1px solid rgba(251,146,60,0.4)', background: 'rgba(251,146,60,0.12)', color: '#fdba74' }}
              >
                {t('home.services.hardware.badge')}
              </span>
            </div>
            <h3 className="text-sm font-semibold text-white mb-1.5 font-display">
              <Link to={IT_SERVICE_PATH} className="after:absolute after:inset-0 hover:text-orange-200">{t('home.services.hardware.title')}</Link>
            </h3>
            <p className="text-xs text-gray-400 leading-relaxed">{t('home.services.hardware.description')}</p>
          </m.div>
        </div>

        <div
        >
          <Link to="/sluzby" className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-300 hover:text-violet-200 transition-colors duration-200 group">
            {t('home.services.exploreCta')}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeServices;

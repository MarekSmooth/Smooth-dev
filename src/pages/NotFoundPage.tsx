import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { PATHS } from '../routes';

// Prerendered to dist/404.html; Netlify serves that file with HTTP 404 for any unknown URL,
// and the client router lands here too for unknown paths during in-app navigation.
const NotFoundPage: React.FC = () => {
  const { t } = useLanguage();

  useEffect(() => {
    document.title = t('seo.notfound.title');
  }, [t]);

  return (
    <section className="min-h-[70dvh] flex items-center bg-[#030712] pt-28 pb-16 px-5 sm:px-6">
      <div className="max-w-3xl mx-auto w-full">
        <p className="text-sm font-medium uppercase tracking-widest text-violet-300 mb-4">{t('notfound.code')}</p>
        <h1 className="text-[clamp(2.2rem,8vw,64px)] font-black mb-5 leading-none tracking-tightest font-display text-white">
          {t('notfound.title')}
        </h1>
        <p className="text-base sm:text-lg text-gray-400 mb-10 max-w-xl leading-relaxed">{t('notfound.text')}</p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <Link to={PATHS.home} className="btn-gradient justify-center rounded-md">
            {t('notfound.home')}
          </Link>
          <Link to={PATHS.contact} className="btn-outline justify-center rounded-md">
            {t('notfound.contact')}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFoundPage;

import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowUp, Facebook, Instagram } from 'lucide-react';
import Logo from './Logo';
import { BUSINESS } from '../data/business';
import { PATHS } from '../routes';
import { t } from '../i18n/texts';

// Build year: the footer is prerendered, so this is fixed at deploy time.
const COPYRIGHT_YEAR = new Date().getFullYear();

const Footer: React.FC = () => {

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-[#030712] relative overflow-hidden">
      <div className="gradient-line" />

      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-10 sm:py-12 relative z-10">
        <div className="flex flex-col items-center lg:flex-row lg:items-stretch gap-6 lg:h-20">
          {/* On mobile this wrapper is display:contents — Logo/Contact become direct items of the outer
              column so they can be reordered/centered independently; at lg it becomes a real flex row again,
              reproducing the original side-by-side desktop pairing untouched. */}
          <div className="contents lg:flex lg:flex-row lg:items-stretch lg:gap-10 lg:flex-shrink-0 lg:order-1">
            {/* Brand — smaller + centered on mobile; fills the fixed row height exactly on desktop */}
            <Logo showText={true} className="order-2 lg:order-1 h-[83px] lg:h-full" />

            {/* Contact */}
            <div className="order-1 lg:order-2 flex flex-col items-center lg:items-stretch gap-2.5 lg:justify-center">
              <a href={BUSINESS.phoneHref} className="flex items-center gap-2 text-gray-400 hover:text-white text-xs transition-colors duration-200">
                <Phone className="w-3.5 h-3.5 text-violet-400 flex-shrink-0" />
                {BUSINESS.phone}
              </a>
              <a href={`mailto:${BUSINESS.email}`} className="flex items-center gap-2 text-gray-400 hover:text-white text-xs transition-colors duration-200">
                <Mail className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                {BUSINESS.email}
              </a>
              <div className="flex items-center gap-2 text-gray-400 text-xs">
                <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                {t('contact.location.value')}
              </div>
            </div>
          </div>

          {/* Social + scroll-to-top — above copyright on mobile, same height level as logo/contact on desktop */}
          <div className="order-3 lg:order-4 flex items-center gap-3 lg:self-center lg:flex-shrink-0">
            <a
              href="https://www.facebook.com/people/Smooth-Development/61591219212769/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200"
              aria-label="Facebook"
            >
              <Facebook className="w-3.5 h-3.5" />
            </a>
            <a
              href="https://www.instagram.com/smooth_development/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200"
              aria-label="Instagram"
            >
              <Instagram className="w-3.5 h-3.5" />
            </a>
            <button
              onClick={scrollToTop}
              className="w-11 h-11 rounded-lg flex items-center justify-center text-white transition-all duration-200 hover:scale-110 active:scale-95"
              style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.8), rgba(109,40,217,0.8))' }}
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Copyright — last on mobile (below everything); centered between the side groups on desktop */}
          <p className="order-4 text-gray-400 text-xs text-center lg:hidden">© {COPYRIGHT_YEAR} Smooth Development</p>
          <div className="hidden lg:flex lg:order-3 lg:flex-1 lg:items-center lg:justify-center lg:min-w-0">
            <p className="text-gray-400 text-xs whitespace-nowrap">© {COPYRIGHT_YEAR} Smooth Development</p>
          </div>
        </div>

        {/* Business identification (required for a sole trader's website) + privacy policy. */}
        <div className="mt-8 pt-6 border-t border-white/[0.06] text-center lg:text-left text-xs text-gray-400 leading-relaxed">
          <p>
            {BUSINESS.owner} · IČO {BUSINESS.ico} · Sídlo: {BUSINESS.seat}
          </p>
          <p>
            {BUSINESS.registration} {BUSINESS.vat}{' '}
            <Link to={PATHS.privacy} className="underline underline-offset-2 hover:text-white">
              {t('footer.privacy')}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

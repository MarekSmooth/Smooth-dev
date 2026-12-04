import React from 'react';
import { Link } from 'react-router-dom';
import { HONEYPOT_FIELD } from '../lib/forms';
import { PATHS } from '../routes';

/**
 * Spam trap: visually hidden and skipped by keyboard and screen readers, so only bots that
 * auto-fill every field ever check it.
 */
export const Honeypot: React.FC<{ checked: boolean; onChange: (checked: boolean) => void }> = ({ checked, onChange }) => (
  <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
    <label>
      Nevyplňujte toto pole
      <input
        type="checkbox"
        name={HONEYPOT_FIELD}
        tabIndex={-1}
        autoComplete="off"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
    </label>
  </div>
);

export const PrivacyNote: React.FC = () => (
  <p className="text-xs text-gray-500 leading-relaxed">
    Odesláním formuláře beru na vědomí{' '}
    <Link to={PATHS.privacy} className="text-violet-300 underline underline-offset-2 hover:text-white">
      informace o zpracování osobních údajů
    </Link>
    . Údaje použiji jen k vyřízení vaší zprávy.
  </p>
);

export const inputClass =
  'w-full px-4 py-3 rounded-xl text-white placeholder-gray-500 text-base sm:text-sm transition-all duration-200 outline-none focus:ring-1 focus:ring-violet-500/50' +
  ' bg-white/[0.04] border border-white/[0.08] focus:border-violet-500/40 focus:bg-white/[0.06]';

export const labelClass = 'block text-xs font-medium text-gray-400 mb-2 uppercase tracking-wider';

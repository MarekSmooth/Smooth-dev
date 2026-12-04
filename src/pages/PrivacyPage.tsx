import React from 'react';
import { usePageSEO } from '../lib/useSEO';
import { PATHS } from '../routes';
import { BUSINESS } from '../data/business';

// Plain-language privacy notice (GDPR art. 13). Content is static, so it lives here rather
// than in the texts dictionary.
const H2 = 'text-xl sm:text-2xl font-bold text-white font-display mt-10 mb-3';
const P = 'text-gray-300 leading-relaxed mb-3';
const UL = 'list-disc pl-5 space-y-1.5 text-gray-300 leading-relaxed mb-3';

const PrivacyPage: React.FC = () => {
  usePageSEO(PATHS.privacy);

  return (
    <section className="bg-[#030712] pt-28 pb-20 px-5 sm:px-6">
      <article className="max-w-3xl mx-auto">
        <h1 className="text-[clamp(2rem,7vw,52px)] font-black leading-tight tracking-tightest font-display text-white mb-4">
          Ochrana osobních údajů
        </h1>
        <p className={P}>
          Na webu sbírám osobní údaje jen tehdy, když mi sami napíšete přes formulář. Tady je
          stručně, co s nimi dělám.
        </p>

        <h2 className={H2}>Kdo údaje zpracovává</h2>
        <p className={P}>
          {BUSINESS.owner}, IČO {BUSINESS.ico}, sídlo {BUSINESS.seat}.
          <br />
          Kontakt pro cokoli ohledně osobních údajů:{' '}
          <a href={`mailto:${BUSINESS.email}`} className="text-violet-300 underline underline-offset-2">
            {BUSINESS.email}
          </a>
          .
        </p>

        <h2 className={H2}>Jaké údaje a proč</h2>
        <p className={P}><strong className="text-white">Kontaktní formulář:</strong> jméno, e-mail, telefon (nepovinně), vybraná služba a text zprávy. Použiji je, abych vám odpověděl a případně připravil nabídku.</p>
        <p className={P}><strong className="text-white">Formulář „Audit webu zdarma“:</strong> jméno, název firmy (nepovinně), adresa webu a telefon nebo e-mail. Použiji je, abych prošel váš web a poslal vám doporučení.</p>
        <p className={P}>
          Právním základem je jednání o smlouvě na vaši žádost (čl. 6 odst. 1 písm. b) GDPR). Údaje
          nepoužívám k rozesílání reklamy a nikomu je neprodávám.
        </p>

        <h2 className={H2}>Jak dlouho je uchovávám</h2>
        <p className={P}>
          Po dobu, kdy spolu řešíme vaši zprávu, a potom nejdéle 12 měsíců od poslední komunikace.
          Pokud spolu uzavřeme smlouvu, uchovávám údaje po dobu spolupráce a dále jen v rozsahu, který
          vyžadují účetní a daňové předpisy.
        </p>

        <h2 className={H2}>Kdo k údajům má přístup</h2>
        <p className={P}>
          Údaje nikomu neprodávám ani nepředávám k marketingu. Technicky mi s nimi pomáhají tito
          zpracovatelé:
        </p>
        <ul className={UL}>
          <li>
            <strong className="text-white">Web3Forms</strong> (Web3Creative, Kerala, Indie): služba, která
            zprávu z formuláře zpracuje a přepošle na můj e-mail. Odeslané údaje neukládá. Sídlí mimo EU;
            předání se řídí její{' '}
            <a href="https://web3forms.com/dpa" className="text-violet-300 underline underline-offset-2" rel="noopener noreferrer" target="_blank">
              smlouvou o zpracování osobních údajů (DPA)
            </a>
            .
          </li>
          <li>
            <strong className="text-white">FORPSI (INTERNET CZ, a.s., Česká republika)</strong>: provozovatel
            mé e-mailové schránky, ve které jsou zprávy uložené.
          </li>
          <li>
            <strong className="text-white">Netlify, Inc. (USA)</strong>: hosting webu. Při každé návštěvě
            zpracovává technické údaje, jako je IP adresa a záznamy o přístupu (logy). Sídlí mimo EU;
            předání do USA probíhá na základě rámce EU-US Data Privacy Framework, ve kterém je Netlify
            certifikován.
          </li>
        </ul>

        <h2 className={H2}>Cookies</h2>
        <p className={P}>Web nepoužívá reklamní ani analytické cookies, proto po vás nechce souhlas s cookies.</p>

        <h2 className={H2}>Vaše práva</h2>
        <p className={P}>Kdykoli mi můžete napsat a požádat o:</p>
        <ul className={UL}>
          <li>informaci, jaké údaje o vás mám, a jejich kopii,</li>
          <li>opravu nepřesných údajů,</li>
          <li>výmaz údajů nebo omezení jejich zpracování,</li>
          <li>předání údajů jinému správci,</li>
        </ul>
        <p className={P}>
          a můžete vznést námitku proti zpracování. Pokud si myslíte, že s údaji nakládám špatně, můžete
          podat stížnost u Úřadu pro ochranu osobních údajů (
          <a href="https://uoou.gov.cz" className="text-violet-300 underline underline-offset-2" rel="noopener noreferrer" target="_blank">uoou.gov.cz</a>
          ).
        </p>

        <p className="text-sm text-gray-400 mt-10">Platné od 4. 12. 2026.</p>
      </article>
    </section>
  );
};

export default PrivacyPage;

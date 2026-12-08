// Content of the per-service landing pages (/sluzby/<slug>). Routes, sitemap, prerendered
// <head> and the Service JSON-LD are all generated from this list (see routes.ts).

export interface ServicePage {
  slug: string;
  path: string;
  /** Short name: breadcrumbs, links between pages and JSON-LD `name`. */
  name: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  lead: string;
  forWhom: string[];
  /** Heading and items of the "what you get" list. */
  getTitle: string;
  get: string[];
  /** Price shown on the page; `minPrice` (CZK) also goes into the JSON-LD offer. */
  price: string;
  priceNote: string;
  minPrice?: number;
  /** Pre-selects the service in the contact form (/kontakt?service=…). */
  contactService: string;
  /** Overrides PRICE_DISCLAIMER (IT servis has no hosting or domain). */
  priceDisclaimer?: string;
  /** Shows the hardware price list instead of the development process steps. */
  priceList?: boolean;
  // Label of the free-audit button; pages without it (systems, AI, IT servis) show no audit button.
  auditLabel?: string;
}

const base = '/sluzby';

/** Shown under every price. */
export const PRICE_DISCLAIMER =
  'Cena za moji práci. Nezahrnuje hosting, doménu ani licence (např. tarif Shoptetu). Nejsem plátce DPH, ceny jsou konečné.';

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: 'tvorba-webu',
    path: `${base}/tvorba-webu`,
    name: 'Tvorba webu',
    auditLabel: 'Audit webu zdarma',
    seoTitle: 'Tvorba webových stránek Brno | Smooth Development',
    seoDescription:
      'Tvorba webů na míru pro firmy a živnostníky z Brna a okolí i celé ČR. Rychlý web, který funguje na mobilu a najdou vás přes něj na Googlu. Od 15 000 Kč.',
    h1: 'Tvorba webových stránek v Brně',
    lead:
      'Postavím vám web, přes který vás zákazníci najdou a rovnou se ozvou. Bude rychlý a bude fungovat na mobilu. Texty vám napíšu tak, aby vás lidé našli na Googlu i Seznamu, nebo vyjdu z vašich podkladů a doladíme je spolu.',
    forWhom: [
      'Živnostníci a malé firmy z Brna a okolí i z celé republiky, které web zatím nemají.',
      'Firmy, jejichž současný web je pomalý, na mobilu se špatně ovládá nebo z něj nechodí poptávky.',
      'Ti, kdo chtějí mít web pod kontrolou: drobné změny si udělají sami, větší zajistím já.',
    ],
    getTitle: 'Co dostanete',
    get: [
      'Web navržený podle vašich služeb a zákazníků, ne podle šablony.',
      'Responzivní design: web funguje na telefonu, tabletu i počítači.',
      'Rychlé načítání a technické SEO, aby vás našel Google.',
      'Správu obsahu podle vás: buď dostanete administraci a texty i fotky si upravíte sami, nebo úpravy zajistím rychle za vás.',
      'Texty na míru: napíšu je s ohledem na vyhledávače, nebo vyjdu z vašich podkladů. Výsledek doladíme spolu.',
      'Kontaktní formulář a jasné výzvy, aby se vám zákazník mohl hned ozvat.',
      'Zaškolení na obsluhu (např. administrace e-shopu) v ceně a 3 měsíce podpory zdarma po spuštění.',
    ],
    price: 'od 15 000 Kč',
    priceNote: 'Konečná cena záleží na rozsahu. Řeknu vám ji po konzultaci, která je zdarma a nezávazná.',
    minPrice: 15000,
    contactService: 'website',
  },
  {
    slug: 'e-shopy',
    path: `${base}/e-shopy`,
    name: 'E-shopy',
    seoTitle: 'Tvorba e-shopů Brno i celá ČR | Smooth Development',
    seoDescription:
      'E-shop na Shoptetu, WooCommerce, Shopify nebo na míru pro firmy z Brna a okolí i celé ČR. Tvorba, nastavení, napojení plateb a SEO. Od 30 000 Kč.',
    h1: 'Tvorba e-shopů v Brně',
    lead:
      'Vytvořím a nastavím e-shop na platformě podle vašeho výběru (Shoptet, WooCommerce, Shopify, PrestaShop nebo jiná), případně naprogramuji vlastní. Napojím platby a nastavím SEO, abyste mohli začít prodávat.',
    forWhom: [
      'Firmy a živnostníci z Brna a okolí i z celé republiky, kteří chtějí začít prodávat online.',
      'Obchody, jejichž e-shop neprodává nebo se špatně spravuje.',
      'Ti, kdo potřebují funkce, které hotové platformy nenabízejí.',
    ],
    getTitle: 'Co dostanete',
    get: [
      'Doporučení platformy podle vašich potřeb: Shoptet, WooCommerce, Shopify, PrestaShop nebo řešení na míru.',
      'Založení a nastavení e-shopu.',
      'Napojení platebních metod.',
      'SEO nastavení, aby vás zákazníci našli na Googlu.',
      'E-shop, ve kterém se dobře nakupuje i na mobilu.',
      'Zaškolení na obsluhu (např. administrace e-shopu) v ceně a 3 měsíce podpory zdarma po spuštění.',
    ],
    price: 'od 30 000 Kč',
    priceNote: 'Konečná cena záleží na platformě a rozsahu. Řeknu vám ji po konzultaci, která je zdarma a nezávazná.',
    minPrice: 30000,
    contactService: 'ecommerce',
    auditLabel: 'Audit e-shopu zdarma',
  },
  {
    slug: 'systemy-na-miru',
    path: `${base}/systemy-na-miru`,
    name: 'Systémy na míru',
    seoTitle: 'Systémy a webové aplikace na míru Brno | Smooth Development',
    seoDescription:
      'Interní systémy a webové aplikace na míru pro firmy z Brna a okolí i celé ČR: evidence, objednávky, správa dat. Nahradí tabulky a papíry.',
    h1: 'Systémy a aplikace na míru v Brně',
    lead:
      'Naprogramuji systém na míru, který nahradí tabulky a papíry. Evidence, objednávky nebo správa dat přesně podle toho, jak vaše firma funguje.',
    forWhom: [
      'Firmy z Brna a okolí i z celé republiky, které vedou zakázky, sklad nebo objednávky v Excelu či na papíře.',
      'Týmy, kde si data posílají e-mailem a nikdo neví, která verze je aktuální.',
      'Ti, komu hotový software nesedí na jejich postupy.',
    ],
    getTitle: 'Co dostanete',
    get: [
      'Rozbor, jak dnes pracujete, a návrh systému.',
      'Webovou aplikaci na míru, kterou otevřete v prohlížeči.',
      'Pomoc s převodem dat z vašich tabulek.',
      'Přehledy z vašich dat, které dnes skládáte ručně.',
      'Zaškolení na obsluhu (např. administrace e-shopu) v ceně a 3 měsíce podpory zdarma po spuštění.',
    ],
    price: 'cena dle poptávky',
    priceNote: 'Každý systém je jiný. Cenu a časový odhad vám připravím po konzultaci, která je zdarma a nezávazná.',
    contactService: 'database',
  },
  {
    slug: 'ai-integrace',
    path: `${base}/ai-integrace`,
    name: 'AI integrace',
    seoTitle: 'AI integrace pro firmy Brno | Smooth Development',
    seoDescription:
      'Zapojím umělou inteligenci tam, kde firmám z Brna a okolí i celé ČR ušetří čas: chatbot na webu, návrhy odpovědí na e-maily nebo zpracování dokumentů.',
    h1: 'AI integrace pro firmy v Brně',
    lead:
      'Zapojím umělou inteligenci tam, kde vám ušetří čas. Nejdřív spolu zjistíme, kde ve vaší firmě dává smysl a kde ne.',
    forWhom: [
      'Firmy z Brna a okolí i z celé republiky, které denně odpovídají na podobné dotazy zákazníků.',
      'Ti, kdo tráví hodiny přepisováním nebo tříděním dokumentů.',
      'Majitelé, kteří chtějí AI vyzkoušet, ale nevědí, kde začít.',
    ],
    getTitle: 'Co dostanete',
    get: [
      'Konzultaci, kde AI dává smysl a kde ne.',
      'Chatbota na web, který odpoví na časté dotazy.',
      'Návrhy odpovědí na e-maily.',
      'Zpracování dokumentů, například vytažení údajů z faktur nebo objednávek.',
      'Automatizaci rutinní práce.',
    ],
    price: 'cena dle poptávky',
    priceNote: 'Cena záleží na tom, co a s jakými nástroji propojíme. Řeknu vám ji po konzultaci, která je zdarma a nezávazná.',
    contactService: 'ai',
  },
  {
    slug: 'it-servis',
    path: `${base}/it-servis`,
    name: 'IT servis',
    seoTitle: 'IT servis a opravy počítačů Brno | Smooth Development',
    seoDescription:
      'Opravy, čištění, upgrady a reinstalace PC a notebooků, odstranění virů, zálohování a nastavení firemních počítačů v Brně a okolí. Za zákazníky jezdím.',
    h1: 'IT servis a opravy počítačů v Brně',
    lead:
      'Opravím, vyčistím a zrychlím vaše počítače a notebooky a nastavím firemní PC tak, aby se na nich dalo hned pracovat. V IT jsem 15 let, včetně serverů pro HP/HPE.',
    forWhom: [
      'Živnostníci a malé firmy bez vlastního IT oddělení.',
      'Firmy, které pořizují nové počítače pro zaměstnance.',
      'Kdokoli, komu zlobí nebo zpomaluje počítač či notebook.',
    ],
    getTitle: 'Ceník',
    get: [],
    price: 'od 300 Kč',
    priceNote: 'Ceny jsou orientační, přesnou cenu opravy vám řeknu po diagnostice. Za zákazníky jezdím.',
    minPrice: 300,
    contactService: 'diagnostics',
    priceDisclaimer: 'Cena za moji práci. Nezahrnuje díly ani licence (např. Windows). Nejsem plátce DPH, ceny jsou konečné.',
    priceList: true,
  },
];

export const findServicePage = (path: string) => SERVICE_PAGES.find((p) => p.path === path);

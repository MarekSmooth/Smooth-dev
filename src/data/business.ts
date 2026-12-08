// Business identity — the single source for footer, contact page and privacy policy.
// (The JSON-LD in index.html repeats these; keep it in sync when anything changes.)

export const BUSINESS = {
  brand: 'Smooth Development',
  owner: 'Marek Hladký',
  ico: '30192994',
  seat: 'Přibice 245, 691 24 Přibice',
  registration: 'Fyzická osoba zapsaná v živnostenském rejstříku.',
  vat: 'Neplátce DPH.',
  phone: '+420 776 677 137',
  phoneHref: 'tel:+420776677137',
  email: 'info@smooth-development.com',
  area: 'Brno a okolí, online po celé ČR',
} as const;

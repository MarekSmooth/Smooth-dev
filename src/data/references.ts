// Client references shown on the homepage ("Co říkají klienti").
// The section stays hidden while this list is empty — add an entry only with the client's
// consent to publish their name and quote.
//
// Example:
// {
//   quote: 'Nový web nám přivádí víc poptávek a konečně ho umíme sami upravovat.',
//   name: 'Jana Nováková',
//   role: 'majitelka',
//   company: 'Kadeřnictví Nováková',
//   url: 'https://www.example.cz',         // optional
//   logo: '/references/novakova.webp',     // optional, square, ~96×96 px
// },

export interface Reference {
  quote: string;
  name: string;
  role?: string;
  company: string;
  url?: string;
  logo?: string;
}

export const references: Reference[] = [];

export type PortfolioCategory = 'website' | 'webapp' | 'eshop';

export interface PortfolioProject {
  titleKey: string;
  descriptionKey: string;
  category: PortfolioCategory;
  tags: string[];
  image: string;
  url: string;
  tagColor: string;
  /** Kind label on the homepage showcase card (Web, E-shop, Systém na míru, AI). */
  kind?: string;
}

// Order matters: WorkShowcase (homepage teaser) shows the first 4, one of each kind —
// web, e-shop, system, AI. MadeBySmoothPage shows the full list, grouped/filtered by category.
export const portfolioProjects: PortfolioProject[] = [
  {
    titleKey: 'made.project1.title',
    kind: 'Web',
    descriptionKey: 'made.project1.description',
    category: 'website',
    tags: ['Autoškola', 'Vite', 'SEO', 'Copywriting', 'Webdesign'],
    image: '/portfolio/autoskolajedu',
    url: 'https://autoskolajedu.cz',
    tagColor: 'bg-violet-500/15 text-violet-300 border-violet-500/20',
  },
  {
    titleKey: 'made.armyshop.title',
    kind: 'E-shop',
    descriptionKey: 'made.armyshop.description',
    category: 'eshop',
    tags: ['Shoptet', 'E-shop', 'Grafika', 'SEO'],
    image: '/portfolio/armyshoporechov',
    url: 'https://www.armyshoporechov.cz',
    tagColor: 'bg-orange-500/15 text-orange-300 border-orange-500/20',
  },
  {
    titleKey: 'made.aqms.title',
    kind: 'Systém na míru',
    descriptionKey: 'made.aqms.description',
    category: 'webapp',
    tags: ['Full-stack', 'PHP MVC', 'QMS'],
    image: '/portfolio/aqms',
    url: '#',
    tagColor: 'bg-blue-500/15 text-blue-300 border-blue-500/20',
  },
  {
    titleKey: 'made.smoothpost.title',
    kind: 'AI',
    descriptionKey: 'made.smoothpost.description',
    category: 'webapp',
    tags: ['Node.js', 'AI', 'Automation'],
    image: '/portfolio/smoothpost',
    url: '#',
    tagColor: 'bg-purple-500/15 text-purple-300 border-purple-500/20',
  },
  {
    titleKey: 'made.project3.title',
    descriptionKey: 'made.project3.description',
    category: 'website',
    tags: ['Auto Detailing', 'Next.js', 'SEO', 'Copywriting', 'Webdesign'],
    image: '/portfolio/mnshine',
    url: 'https://mnshine.cz',
    tagColor: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/20',
  },
  {
    titleKey: 'made.project4.title',
    descriptionKey: 'made.project4.description',
    category: 'website',
    tags: ['Rekvalifikační kurzy', 'SEO', 'Copywriting', 'Webdesign'],
    image: '/portfolio/kurzystudiomirage',
    url: 'https://kurzystudiomirage.cz',
    tagColor: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/20',
  },
  {
    titleKey: 'made.project5.title',
    descriptionKey: 'made.project5.description',
    category: 'website',
    tags: ['Odtahová služba', 'Vite', 'SEO', 'Copywriting', 'Webdesign'],
    image: '/portfolio/vrakybrno',
    url: 'https://vraky-brno.cz',
    tagColor: 'bg-amber-500/15 text-amber-300 border-amber-500/20',
  },
  {
    titleKey: 'made.project2.title',
    descriptionKey: 'made.project2.description',
    category: 'website',
    tags: ['Kadeřnictví', 'SEO', 'Copywriting', 'Webdesign'],
    image: '/portfolio/kadernicehelena',
    url: 'https://kadernicehelena.cz',
    tagColor: 'bg-pink-500/15 text-pink-300 border-pink-500/20',
  },
];

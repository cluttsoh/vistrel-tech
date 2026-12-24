export const APP_URL = 'https://app.vistrel.cloud';

// Who we are, as shown in the footer and told to search engines. Keep it identical to the
// Google Business Profile and any other listing.
export const COMPANY = {
  name: 'Vistrel Visual',
  legalName: 'Worship Tech Resources LLC',
  description: 'Vistrel Visual supplies LED walls and LED posters for churches, schools and businesses, with planning, installation and the Vistrel Cloud app for posters.',
  address: {
    streetAddress: '7044 Fairfield Business Center Drive',
    addressLocality: 'Fairfield',
    addressRegion: 'OH',
    postalCode: '45014',
    addressCountry: 'US',
  },
};

type NavItem = { href: string; label: string; note?: string; children?: NavItem[] };
export const nav: NavItem[] = [
  {
    href: '/posters/', label: 'LED posters',
    children: [
      { href: '/posters/max/', label: 'Poster Max', note: '91 in, folds into two sides' },
      { href: '/posters/essential/', label: 'Poster Essential', note: '80 in, slim and light' },
      { href: '/posters/pro/', label: 'Poster Pro', note: '80 in, our sharpest' },
      { href: '/posters/#compare', label: 'Compare the posters' },
    ],
  },
  {
    href: '/walls/', label: 'LED walls',
    children: [
      { href: '/walls/essential/', label: 'Wall Essential', note: 'What most churches choose' },
      { href: '/walls/pro/', label: 'Wall Pro', note: 'Finer detail for stages and cameras' },
      { href: '/walls/tour/', label: 'Wall Tour', note: 'Sets up and packs away' },
      { href: '/walls/#compare', label: 'Compare the walls' },
    ],
  },
  { href: '/cloud/', label: 'Vistrel Cloud' },
  { href: '/installation/', label: 'Installation' },
  { href: '/guides/', label: 'Guides' },
  { href: '/about/', label: 'About' },
];

export const downloads = {
  posterSheet: { href: '/downloads/Vistrel_Poster_Essential_Spec_Sheet.pdf', label: 'Vistrel Poster Essential spec sheet', size: '1.1 MB' },
  maxSheet: { href: '/downloads/Vistrel_Poster_Max_Spec_Sheet.pdf', label: 'Vistrel Poster Max spec sheet', size: '1.5 MB' },
  wallEssentialSheet: { href: '/downloads/Vistrel_Wall_Essential_Spec_Sheet.pdf', label: 'Vistrel Wall Essential spec sheet', size: '0.8 MB' },
  wallProSheet: { href: '/downloads/Vistrel_Wall_Pro_Spec_Sheet.pdf', label: 'Vistrel Wall Pro spec sheet', size: '1.7 MB' },
  cloudBrochure: { href: '/downloads/Vistrel_Cloud_Brochure.pdf', label: 'Vistrel Cloud brochure', size: '7.7 MB' },
};

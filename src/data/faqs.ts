// Buyer questions shown on the overview pages. Only state facts that are already on the product pages.
export type Faq = { q: string; a: string }; // a is HTML

export const wallFaqs: Faq[] = [
  { q: 'What pixel pitch do most churches choose?', a: 'P1.9 or P2.6. Allow about 3 feet of viewing distance for each millimeter of pitch, so P2.6 suits a front row about 8 to 9 feet away. See our <a href="/guides/church-led-wall-pixel-pitch-and-size/">size and pixel pitch guide</a>.' },
  { q: 'Do Vistrel LED walls work with ProPresenter?', a: 'Yes. Your presentation computer sends the picture to a NovaStar processor, which maps it across the panels. ProPresenter and other presentation software both work.' },
  { q: 'Will the wall flicker on our livestream?', a: 'All three walls refresh at 3840 Hz or higher, which helps prevent flicker and rolling lines on camera. Wall Pro and Wall Tour have 7680 Hz options.' },
  { q: 'Can one part be fixed without taking the wall down?', a: 'Yes. Walls are made of small modules. On Wall Essential and Wall Pro, modules come off from the front, so one can be swapped while the wall stays up.' },
  { q: 'How much does an LED wall cost?', a: 'It depends mostly on size and pixel pitch, then on mounting and installation. Our <a href="/guides/church-led-wall-cost/">cost guide</a> explains what a full quote should include, or <a href="/contact/?topic=walls">ask us for a quote</a>.' },
];

export const posterFaqs: Faq[] = [
  { q: 'Do LED posters need to be mounted or installed?', a: 'No. They stand on a wheeled base. Roll the poster into place, plug it in and connect it to your network.' },
  { q: 'How do we change what is on the poster?', a: 'With <a href="/cloud/">Vistrel Cloud</a>, which comes with every Vistrel poster and runs in a web browser on a laptop or phone.' },
  { q: 'Can a poster show something different on each side?', a: 'Yes. <a href="/posters/max/">Poster Max</a> shows a different picture on the front and the back when it is folded.' },
  { q: 'Can several posters make one big picture?', a: 'Yes. Up to six Poster Essential screens can be linked side by side as an option.' },
  { q: 'Is an LED poster better than a TV for a church lobby?', a: 'It depends on the spot. A poster is taller and easier to move, and a TV is sharper at arm\'s length and costs less. Our <a href="/guides/church-lobby-digital-signage/">lobby signage guide</a> compares them.' },
];

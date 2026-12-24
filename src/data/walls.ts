// Vistrel Wall Essential: the main wall line
export const essHead = [
  ['P1.9', 'VW-E19'], ['P1.9 High Bright', 'VW-E19H'], ['P2.6', 'VW-E26'], ['P2.6 High Bright', 'VW-E26H'], ['P3.9', 'VW-E39'],
];
export const essRows: [string, ...string[]][] = [
  ['Pixel pitch', '1.9 mm', '1.9 mm', '2.6 mm', '2.6 mm', '3.9 mm'],
  ['LED', 'SMD1515', 'SMD1516', 'SMD1515', 'SMD1516', 'SMD2020'],
  ['Panel resolution 500 × 500', '256 × 256', '256 × 256', '192 × 192', '192 × 192', '128 × 128'],
  ['Panel resolution 500 × 1000', '256 × 512', '256 × 512', '192 × 384', '192 × 384', '128 × 256'],
  ['Brightness', '800 to 1000 nits', '4000 to 4500 nits', '800 to 1000 nits', '4000 to 4500 nits', '800 to 1000 nits'],
  ['Power, max / average (W/m²)', '460 / 155', '600 / 200', '450 / 150', '600 / 200', '520 / 175'],
  ['Viewing angle (H / V)', '160° / 155°', '160° / 160°', '160° / 145°', '160° / 160°', '160° / 150°'],
  ['Contrast', '13,000:1', '—', '30,000:1', '—', '42,000:1'],
];
export const essShared: [string, string][] = [
  ['Panel size', '500 × 500 × 65 mm or 500 × 1000 × 65 mm'],
  ['Panel weight', '500 × 500: 6.1 kg (13.4 lb) · 500 × 1000: 11.5 kg (25.4 lb)'],
  ['Panel material', 'Die-cast aluminum'],
  ['Refresh rate', '3840 Hz or higher'],
  ['Communication', 'CAT5'],
  ['Corners', 'Custom 45° panels for seamless corners'],
  ['Gentle curves', '±5° per panel, 11.45 m minimum circle'],
  ['Module size and layout', '250 × 250 mm, 2 × 2 or 2 × 4 per panel'],
  ['Maintenance', 'Front service, built-in monitoring'],
  ['Installation', 'Stacked, wall-mounted or recessed'],
  ['Rating', 'IP20, indoor'],
  ['Certifications', 'CE, FCC, ETL'],
  ['Control system', 'NovaStar processor'],
];

// Vistrel Wall Pro: the fine-pitch step up
export const proHead = [['P1.5', 'VW-P15'], ['P1.9', 'VW-P19'], ['P2.6', 'VW-P26'], ['P2.9', 'VW-P29']];
export const proRows: [string, ...string[]][] = [
  ['Pixel pitch', '1.57 mm', '1.98 mm', '2.60 mm', '2.97 mm'],
  ['LED', 'SMD1212', 'SMD1515', 'SMD1515', 'SMD2020'],
  ['Packaging', 'HOB / GOB', 'HOB / GOB', 'SMD', 'SMD'],
  ['Pixel density (px/m²)', '407,040', '254,016', '147,456', '112,896'],
  ['Panel size (mm)', '500 × 500 × 40', '500 × 500 × 40', '500 × 500 × 40 or 500 × 1000 × 40', '500 × 500 × 40 or 500 × 1000 × 40'],
  ['Panel resolution', '318 × 318', '252 × 252', '192 × 192 or 192 × 384', '168 × 168 or 168 × 336'],
  ['Scan rate', '1/53', '1/42', '1/32', '1/28'],
  ['Brightness', '600 to 800 nits', '600 to 800 nits', '600 to 800 nits', '600 to 800 nits'],
];
export const proShared: [string, string][] = [
  ['Refresh rate', '3840 Hz / 7680 Hz'],
  ['Gray scale', '14 to 16 bit'],
  ['Color temperature', '6500 to 9500 K'],
  ['Panel weight', '500 × 500: 4.9 kg (10.8 lb) · 500 × 1000: 9.2 kg (20.3 lb) (±10%)'],
  ['Panel material', 'Die-cast aluminum'],
  ['Power, max / average', '580 W/m² / 290 W/m²'],
  ['Viewing angle', 'H 160° / V 140°'],
  ['Input voltage', 'AC 100 to 240 V, 50/60 Hz'],
  ['Rating', 'IP30, indoor'],
  ['Maintenance', 'Front and rear'],
  ['Curve', '−7.5° / −5° / 0° / +5° (optional curved cabinets)'],
  ['Max stack or hang', '10 m'],
  ['Operating', '−20 to 45 °C, 10 to 60% RH'],
  ['Control system', 'NovaStar processor'],
];
// Vistrel Wall Tour: portable / rental
export const tourHead = [['P1.9', 'VW-T19'], ['P2.6', 'VW-T26']];
export const tourRows: [string, ...string[]][] = [
  ['Pixel pitch', '1.9 mm', '2.6 mm'],
  ['LED options', 'HOB or IMD', 'SMD'],
  ['Module resolution', '128 × 128', '96 × 96'],
  ['Panel resolution', '256 × 256', '192 × 192'],
  ['Pixel density (px/m²)', '262,144', '147,456'],
  ['Brightness', '800 to 1500 nits', '800 to 1200 nits'],
  ['Viewing angle (H / V)', 'Up to 170° / 170°', '160° / 120°'],
  ['Contrast', '5,000:1 to 10,000:1', '5,000:1 to 8,000:1'],
  ['Power, max / average (W/m²)', '450 to 600 / 150 to 200', '450 to 580 / 150 to 200'],
  ['Panel weight', '6.4 to 6.6 kg (14.1 to 14.6 lb)', '6 kg (13.2 lb)'],
];
export const tourShared: [string, string][] = [
  ['Panel size', '500 × 500 × 71 mm'],
  ['Module size', '250 × 250 mm (2 × 2 per panel)'],
  ['Shaped add-on panels', 'Triangle, quarter-round, half-width and curved'],
  ['Refresh rate', '3840 Hz or higher (7680 Hz options)'],
  ['Input voltage', 'AC 100 to 240 V, 50/60 Hz'],
  ['Rating', 'IP50, indoor'],
  ['Certifications', 'CE, FCC, ETL'],
  ['Control system', 'NovaStar processor, CAT5'],
];

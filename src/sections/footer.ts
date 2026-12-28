import { palettes, paperStyle, type PaletteName } from '@/art/palettes';
import { print, type SharedStamp } from '@/art/stamp';
import type { SiteText } from '@/text/en';

const WEEK: { stamp: SharedStamp; color: PaletteName }[] = [
  { stamp: 'book', color: 'lime' },
  { stamp: 'lotus', color: 'lilac' },
  { stamp: 'drop', color: 'sky' },
  { stamp: 'dumbbell', color: 'bone' },
  { stamp: 'apple', color: 'mint' },
  { stamp: 'guitar', color: 'peach' },
  { stamp: 'moon', color: 'night' },
];

/** A row of papers, one for each day of a week. */
export const paperWeek = () =>
  `<div class="paper-week" aria-hidden="true">${WEEK.map(({ stamp, color }) => `<span class="paper" style="${paperStyle(palettes[color])}">${print({ stamp })}</span>`).join('')}</div>`;

export const footer = ({ text, links }: { text: SiteText; links: string }) =>
  `<footer>${paperWeek()}<div class="footer-words"><p>${links}</p><p class="small">${text.trademarks}</p></div></footer>`;

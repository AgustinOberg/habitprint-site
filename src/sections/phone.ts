import { page, palettes, paperStyle, type PaletteName } from '@/art/palettes';
import { print, tiltAt, type SharedStamp } from '@/art/stamp';
import { seal } from '@/art/seal';
import type { SiteText } from '@/text/en';

interface Tile {
  id: keyof SiteText['phone']['habits'];
  color: PaletteName;
  stamp: SharedStamp;
  /** The days of the month before today. A day without a print is a dot. */
  past: string;
}

const TILES: Tile[] = [
  { id: 'read', color: 'tangerine', stamp: 'book', past: 'xxxxxxxxxxxxxxxxxxxxxxxxxxx' },
  { id: 'train', color: 'lime', stamp: 'dumbbell', past: 'x·xx·x·xxx·xxxxxx···xxxxx·' },
  { id: 'meditate', color: 'lilac', stamp: 'lotus', past: 'xxxxxxxxxxxx·xxxxxxxxxxxxxx' },
  { id: 'water', color: 'sky', stamp: 'drop', past: 'xxx·xxxxxxxxxxx·xxxxxxxxxxx' },
  { id: 'fruit', color: 'rose', stamp: 'apple', past: 'x·xxxxx·xxxxxxxxxx·xxxxxxxx' },
  { id: 'plants', color: 'forest', stamp: 'pottedPlant', past: '·x··x·x·x··x···x··x·x····x·' },
];

const DAYS_IN_MONTH = 31;
const TODAY = 28;
/** The month begins on the second day of a week. */
const FIRST_COLUMN = 2;

const month = ({ stamp, past }: Tile) =>
  Array.from({ length: DAYS_IN_MONTH }, (_, index) => {
    const day = index + 1;
    const place = `--day:${day}${day === 1 ? `;grid-column:${FIRST_COLUMN}` : ''}`;
    if (day === TODAY) return `<i class="today dot">${print({ stamp, tilt: tiltAt(day) })}</i>`;
    return day < TODAY && past[index] === 'x'
      ? `<i style="${place}">${print({ stamp, tilt: tiltAt(day) })}</i>`
      : `<i class="dot" style="${place}"></i>`;
  }).join('');

/** The first screen of the app, alive: a finger shows how a day is printed, and then the visitor can. */
export const phone = (text: SiteText) => {
  const { left, habits, tabs, hint, done } = text.phone;
  const tiles = TILES.map((tile, index) => {
    const name = habits[tile.id];
    return `<li class="paper phone-tile" style="${paperStyle(palettes[tile.color])};--tile:${index}" data-band><b>${name}</b>${seal({ stamp: tile.stamp, label: `${name}, ${text.today}` })}<div class="month" aria-hidden="true">${month(tile)}</div></li>`;
  }).join('');
  return `<figure class="phone" data-phone data-lands data-day data-left='${JSON.stringify(left)}'>
<div class="phone-body"><div class="paper phone-screen" style="${paperStyle(page)}">
<div class="phone-top"><span class="phone-time" aria-hidden="true">9:41</span><p class="phone-left"><span data-day-left>${left[TILES.length]}</span></p></div>
<ul class="phone-tiles">${tiles}</ul>
<div class="phone-pad" aria-hidden="true"><span>${tabs[0]}</span><b>${tabs[1]}</b><span>${tabs[2]}</span><i></i></div>
<i class="finger" aria-hidden="true" data-finger></i>
</div></div>
<figcaption data-phone-hint data-done="${done}" aria-live="polite">${hint}</figcaption>
</figure>`;
};

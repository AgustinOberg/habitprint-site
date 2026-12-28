import { palettes, paperStyle, type PaletteName } from '@/art/palettes';
import { print, type SharedStamp } from '@/art/stamp';
import { seal } from '@/art/seal';
import { printed } from '@/art/words';
import type { SiteText } from '@/text/en';

const TILES: { stamp: SharedStamp; color: PaletteName }[] = [
  { stamp: 'dumbbell', color: 'lime' },
  { stamp: 'apple', color: 'rose' },
  { stamp: 'drop', color: 'sky' },
  { stamp: 'lotus', color: 'lilac' },
];

/** The places where a habit can be printed without opening the app. All of them work here too. */
export const anywhere = (text: SiteText) => {
  const { title, message, widget, tiles, siri, siriMessage, notice, noticeMessage } = text.anywhere;
  const { today } = text;
  const smallTiles = TILES.map(
    ({ stamp, color }, index) =>
      `<div class="paper tile" style="${paperStyle(palettes[color])}">${seal({ stamp, label: `${tiles[index]}, ${today}` })}<span>${tiles[index]}</span></div>`,
  ).join('');
  return `<section class="paper anywhere" style="${paperStyle(palettes.forest)}">
<div class="words">
${printed({ tag: 'h2', sentence: title, className: 'huge-ish' })}
<div class="aside"><p>${message}</p></div>
</div>
<div class="places" data-lands>
<div class="widget paper widget-one" style="${paperStyle(palettes.tangerine)}">${seal({ stamp: 'book', label: `${widget}, ${today}` })}<span>${widget}</span></div>
<div class="widget widget-many">${smallTiles}</div>
<figure class="siri">${printed({ tag: 'blockquote', sentence: siri, className: 'siri-words' })}<figcaption>${siriMessage}</figcaption></figure>
<figure class="notice" data-notice data-printed="${notice.printed}" data-postponed="${notice.postponed}">
<div class="notice-card"><span class="notice-icon paper" style="${paperStyle(palettes.tangerine)}">${print({ stamp: 'book' })}</span><p><b>${notice.title}</b><span data-notice-message aria-live="polite">${notice.message}</span></p><div class="notice-actions" data-notice-actions><button type="button" data-notice-print>${notice.print}</button><button type="button" data-notice-later>${notice.later}</button></div></div>
<figcaption>${noticeMessage}</figcaption>
</figure>
</div>
</section>`;
};

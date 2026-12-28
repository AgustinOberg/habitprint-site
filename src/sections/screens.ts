import { palettes, paperStyle } from '@/art/palettes';
import { printed } from '@/art/words';
import type { SiteText } from '@/text/en';

/** The real size of the pictures, which are half of the ones the phone takes. */
export const SHOT_SIZE = { width: 660, height: 1434 } as const;

export const SHOTS = ['month', 'progress', 'timer', 'year', 'awards', 'share'] as const;

/** Real screens of the app, in the language of the page. */
export const screens = ({ text, lang, root }: { text: SiteText; lang: string; root: string }) => {
  const { title, shots } = text.screens;
  const items = SHOTS.map(
    (shot) =>
      `<li><img src="${root}assets/shots/${lang}-${shot}.webp" width="${SHOT_SIZE.width}" height="${SHOT_SIZE.height}" alt="${shots[shot]}" loading="lazy" decoding="async"><span>${shots[shot]}</span></li>`,
  ).join('');
  return `<section class="paper screens" style="${paperStyle(palettes.lilac)}">
<div class="words">${printed({ tag: 'h2', sentence: title, className: 'huge-ish' })}</div>
<ul class="shots" data-fan tabindex="0" aria-label="${title}">${items}</ul>
</section>`;
};

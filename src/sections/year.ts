import { page, paperStyle } from '@/art/palettes';
import { printed } from '@/art/words';
import type { SiteText } from '@/text/en';

/** How many prints the demo year has. */
export const YEAR_PRINTS = 1850;

/** The third step: a year that prints itself, faster and faster, while its number grows. */
export const year = ({ text, lang }: { text: SiteText; lang: string }) => {
  const { title, count, message, again } = text.year;
  return `<section class="paper year" style="${paperStyle(page)}" data-year data-prints="${YEAR_PRINTS}">
<div class="words">
${printed({ tag: 'h3', sentence: title, className: 'huge-ish', number: 3 })}
<div class="aside"><p>${message}</p></div>
</div>
<div class="year-total"><p><span class="year-count" data-year-count>${YEAR_PRINTS.toLocaleString(lang, { useGrouping: 'always' })}</span> <span class="title">${count}</span></p><button type="button" class="pill" data-year-again>${again}</button></div>
<canvas class="quilt" data-quilt aria-hidden="true"></canvas>
</section>`;
};

import { palettes, paperStyle } from '@/art/palettes';
import { printed } from '@/art/words';
import { phone } from '@/sections/phone';
import { stores } from '@/sections/stores';
import type { SiteText } from '@/text/en';

/** What the app is, how to get it, and the app itself, all before the first scroll. */
export const hero = ({ text, header }: { text: SiteText; header: string }) => {
  const { title, lead } = text.hero;
  return `<section class="paper hero" id="top" style="${paperStyle(palettes.tangerine)}">
${header}
<div class="hero-stage">
<div class="hero-words">
${printed({ tag: 'h1', sentence: title, className: 'huge' })}
<p class="lead">${lead}</p>
${stores(text)}
</div>
${phone(text)}
</div>
</section>`;
};

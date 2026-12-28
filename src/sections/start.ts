import { palettes, paperStyle } from '@/art/palettes';
import { seal } from '@/art/seal';
import { printed } from '@/art/words';
import { IS_OUT_SOMEWHERE } from '@/links';
import { stores } from '@/sections/stores';
import type { SiteText } from '@/text/en';

/** The end of the page: the habit that the visitor wrote, and the bar of the app grown into a place to get it. */
export const start = (text: SiteText) => {
  const { title, before } = IS_OUT_SOMEWHERE ? text.start : text.startSoon;
  const { first } = text.writer;
  return `<section class="paper start" id="get" style="${paperStyle(palettes.mint)}" data-visitor>
<div class="start-stage">
${seal({ stamp: 'runner', label: first, className: 'visitor-seal' })}
<div class="start-words">
${printed({ tag: 'h2', sentence: title, className: 'huge' })}
<p class="lead">${before} <b data-visitor-name>${first}</b>.</p>
</div>
</div>
<div class="slab" data-lands>${stores(text)}</div>
</section>`;
};

import { palettes, paperStyle } from '@/art/palettes';
import { printed } from '@/art/words';
import type { SiteText } from '@/text/en';

/** What the app leaves out on purpose. */
export const without = (text: SiteText) => {
  const { title, items, message } = text.without;
  return `<section class="paper without" style="${paperStyle(palettes.night)}">
${printed({ tag: 'h2', sentence: title, className: 'title' })}
<ul>${items.map(([what, why]) => `<li data-lands><b class="huge">${what}</b><span>${why}</span></li>`).join('')}</ul>
<p>${message} <a href="privacy/">${text.nav.privacy}</a></p>
</section>`;
};

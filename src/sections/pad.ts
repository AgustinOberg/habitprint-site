import { palettes, paperStyle } from '@/art/palettes';
import { print } from '@/art/stamp';
import { IS_OUT_SOMEWHERE } from '@/links';
import { cta, soon } from '@/sections/cta';
import type { SiteText } from '@/text/en';

/** The bar of the app. It always says what this is and how to get it. */
export const pad = (text: SiteText) => {
  const { note, get } = text.pad;
  const button = IS_OUT_SOMEWHERE
    ? cta({ label: get, href: '#get', data: 'data-get' })
    : soon({ label: text.stores.soon });
  return `<div class="pad" data-pad><p class="pad-name"><span class="paper pad-icon" style="${paperStyle(palettes.tangerine)}">${print({ stamp: 'flower' })}</span><span><b>HabitPrint</b><small>${note}</small></span></p>${button}</div>`;
};

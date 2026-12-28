import { STORES } from '@/links';
import { cta, soon } from '@/sections/cta';
import type { SiteText } from '@/text/en';

const storeButton = ({ store, text }: { store: keyof typeof STORES; text: SiteText }) => {
  const { url, isOut } = STORES[store];
  const data = `data-store="${store}"`;
  return isOut
    ? cta({ label: text.stores[store], href: url, data })
    : soon({ label: text.stores.soon, detail: text.stores.soonOn[store], data });
};

/** The two ways to get the app, and what it costs. The one for the phone of the visitor goes first. */
export const stores = (text: SiteText) =>
  `<div class="stores"><p class="stores-links">${storeButton({ store: 'iphone', text })}${storeButton({ store: 'android', text })}</p><p class="stores-note">${text.stores.note}</p></div>`;

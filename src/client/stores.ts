import { all } from '@/client/dom';

const phoneOfVisitor = () => {
  if (/android/i.test(navigator.userAgent)) return 'android';
  return /iphone|ipad|ipod/i.test(navigator.userAgent) ? 'iphone' : null;
};

/** On a phone, its own store goes first and the bar at the bottom opens it. */
export const startStores = () => {
  const phone = phoneOfVisitor();
  if (phone === null) return;
  for (const button of all('[data-store]')) {
    button.classList.toggle('is-quiet', button.dataset.store !== phone);
    if (button.dataset.store !== phone) button.parentElement?.append(button);
  }
  const own = document.querySelector<HTMLAnchorElement>(`a[data-store="${phone}"]`);
  const get = document.querySelector<HTMLAnchorElement>('[data-get]');
  if (own && get) get.href = own.href;
};

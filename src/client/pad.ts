import { all, watchVisibility } from '@/client/dom';

/** The bar with the download is there whenever no other download is on the screen. */
export const startPad = () => {
  const pad = document.querySelector<HTMLElement>('[data-pad]');
  if (pad === null) return;
  const others = new Set<Element>();
  for (const other of all('.hero .stores, .slab, footer')) {
    watchVisibility({
      element: other,
      onChange: (isVisible) => {
        if (isVisible) others.add(other);
        else others.delete(other);
        pad.classList.toggle('is-shown', others.size === 0);
      },
    });
  }
};

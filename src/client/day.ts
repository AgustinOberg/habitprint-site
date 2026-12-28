import { all, replay } from '@/client/dom';
import { listenToPresses } from '@/client/seals';

const readList = (json: string | undefined): string[] => JSON.parse(json ?? '[]');

/** The time between the hop of a seal and the one of the next, once the whole day is done. */
const WAVE_STEP = 90;

/** A list of habits that knows how many are left, and prints today on each one when it is done. */
const startOne = (day: HTMLElement) => {
  const left = day.querySelector<HTMLElement>('[data-day-left]');
  if (left === null) return;
  const sentences = readList(day.dataset.left);
  const seals = all<HTMLButtonElement>('[data-seal]', day);

  const isDone = (seal: Element) => seal.getAttribute('aria-pressed') === 'true';

  const celebrate = (last: Element) => {
    const from = seals.findIndex((seal) => seal === last);
    for (const [index, seal] of seals.entries()) {
      const distance = Math.abs(index - from);
      if (distance === 0) continue;
      setTimeout(() => replay({ element: seal, name: 'is-hopping' }), 180 + distance * WAVE_STEP);
    }
    replay({ element: day, name: 'is-complete' });
  };

  listenToPresses({
    inside: day,
    onPress: ({ seal, count }) => {
      const band = seal.closest<HTMLElement>('[data-band]');
      band?.querySelector('.today')?.classList.toggle('is-printed', isDone(seal));
      const status = band?.querySelector('.band-status');
      if (band && status) status.textContent = readList(band.dataset.status)[count] ?? '';

      const remaining = seals.filter((other) => !isDone(other)).length;
      const sentence = sentences[remaining] ?? '';
      if (left.textContent === sentence) return;
      left.textContent = sentence;
      replay({ element: left, name: 'is-changing' });
      if (remaining === 0) celebrate(seal);
    },
  });
};

export const startDays = () => {
  for (const day of all('[data-day]')) startOne(day);
};

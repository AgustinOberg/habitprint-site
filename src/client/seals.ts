import { all, replay } from '@/client/dom';
import { burst } from '@/client/ink-burst';

/** What a seal tells to whatever is around it, after somebody pressed it. */
export interface Press {
  seal: HTMLButtonElement;
  /** How many times are done. */
  count: number;
  isDone: boolean;
}

const PRESS_EVENT = 'seal-press';
/** In milliseconds, on the phones that let a page do it. */
const VIBRATION = { print: 8, done: [12, 60, 22] };

const timesOf = (seal: HTMLButtonElement) => Number(seal.dataset.times ?? 1);
const countOf = (seal: HTMLButtonElement) => Number(seal.dataset.count ?? 0);

const show = ({ seal, count }: { seal: HTMLButtonElement; count: number }) => {
  const times = timesOf(seal);
  seal.dataset.count = String(count);
  seal.setAttribute('aria-pressed', String(count === times));
  seal.style.setProperty('--level', String(count / times));
  for (const [index, arc] of all<SVGPathElement>('.seal-arc', seal).entries()) {
    arc.classList.toggle('is-inked', index < count);
  }
};

const shapeOf = (seal: HTMLButtonElement) =>
  seal.querySelector('[data-shape]')?.getAttribute('d') ?? '';

const tell = (press: Press) =>
  press.seal.dispatchEvent(new CustomEvent<Press>(PRESS_EVENT, { detail: press, bubbles: true }));

interface PressParams {
  seal: HTMLButtonElement;
  /** The page shows some presses by itself, and a phone only trembles for the ones of a person. */
  isByHand?: boolean;
}

/** Prints one more time, or takes everything back when the day was already done. */
export const press = ({ seal, isByHand = true }: PressParams) => {
  const times = timesOf(seal);
  const isPrint = countOf(seal) < times;
  const count = isPrint ? countOf(seal) + 1 : 0;
  const isDone = count === times;
  show({ seal, count });
  if (isPrint) {
    if (isByHand) navigator.vibrate?.(isDone ? VIBRATION.done : VIBRATION.print);
    replay({ element: seal, name: isDone ? 'is-landing' : 'is-hopping' });
    burst({
      from: seal.getBoundingClientRect(),
      shape: shapeOf(seal),
      color: getComputedStyle(seal).color,
      amount: isDone ? 1 : 0.4,
    });
  }
  tell({ seal, count, isDone });
};

interface ListenParams {
  inside: EventTarget;
  onPress: (press: Press) => void;
}

export const listenToPresses = ({ inside, onPress }: ListenParams) => {
  inside.addEventListener(PRESS_EVENT, (event) => {
    if (event instanceof CustomEvent) onPress(event.detail as Press);
  });
};

/** Puts another stamp on a seal. */
export const carve = ({ seal, shape }: { seal: Element; shape: string }) => {
  for (const path of all<SVGPathElement>('[data-shape]', seal)) path.setAttribute('d', shape);
};

/** Leaves a seal open, without telling anybody. */
export const reopen = (seal: HTMLButtonElement) => show({ seal, count: 0 });

export const startSeals = () => {
  for (const seal of all<HTMLButtonElement>('[data-seal]')) {
    seal.addEventListener('click', () => press({ seal }));
  }
};

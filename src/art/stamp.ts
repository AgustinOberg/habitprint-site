import shapes from '@/art/stamp-shapes.json';

export type StampName = keyof typeof shapes;

/** Every stamp is one path on a board of 100 by 100. */
export const pathOf = (name: StampName) => shapes[name];

/** The stamps that a page prints many times. Each one is written once, and every print points to it. */
const SHARED = [
  'flower',
  'book',
  'lotus',
  'drop',
  'dumbbell',
  'apple',
  'guitar',
  'moon',
  'pottedPlant',
] as const;

export type SharedStamp = (typeof SHARED)[number];

export const sharedStamps = () =>
  `<svg class="shared" aria-hidden="true">${SHARED.map((name) => `<symbol id="stamp-${name}" viewBox="0 0 100 100"><path d="${pathOf(name)}" fill-rule="evenodd"/></symbol>`).join('')}</svg>`;

interface PrintParams {
  stamp: SharedStamp;
  /** In degrees. No two prints of a hand are straight in the same way. */
  tilt?: number;
}

export const print = ({ stamp, tilt = 0 }: PrintParams) =>
  `<svg class="print" viewBox="0 0 100 100" aria-hidden="true"${tilt === 0 ? '' : ` style="--tilt:${tilt}deg"`}><use href="#stamp-${stamp}"/></svg>`;

const LARGEST_TILT = 8;

/** A small angle that looks random and stays the same for each place. */
export const tiltAt = (place: number) =>
  ((place * 73 + 31) % (LARGEST_TILT * 2 + 1)) - LARGEST_TILT;

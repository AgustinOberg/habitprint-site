import { pathOf, type StampName } from '@/art/stamp';

/**
 * The seal of a habit, with the measures of the app: an open ring until the day is done, and then
 * a solid disc with the stamp carved in it and a badge with a check.
 */

const SIZE = 100;
const CENTER = SIZE / 2;
/** The part of the seal that its stamp takes. */
const STAMP_RATIO = 0.6;
/** The line of a time that is done, and the one of a time that is still open. */
const INK_LINE = 6;
const OPEN_LINE = 1.8;

const BADGE = {
  center: 86,
  radius: 20,
  margin: 3,
  scallops: 9,
  depth: 0.075,
  points: 180,
} as const;
const CHECK = [
  [-0.38, 0.02],
  [-0.1, 0.3],
  [0.4, -0.28],
] as const;

const round = (value: number) => Math.round(value * 100) / 100;

const pathThrough = (points: (readonly [number, number])[]) =>
  points.map(([x, y], index) => `${index === 0 ? 'M' : 'L'}${round(x)} ${round(y)}`).join('');

/** A disc with a scalloped edge, around its own center. */
const badgePath = (radius: number) =>
  `${pathThrough(
    Array.from({ length: BADGE.points }, (_, point) => {
      const angle = (point / BADGE.points) * 2 * Math.PI;
      const distance = radius * (1 + BADGE.depth * Math.cos(BADGE.scallops * angle));
      return [distance * Math.cos(angle), distance * Math.sin(angle)] as const;
    }),
  )}Z`;

const checkPath = pathThrough(CHECK.map(([x, y]) => [x * BADGE.radius, y * BADGE.radius] as const));

const arcPath = ({ index, times }: { index: number; times: number }) => {
  const radius = (SIZE - INK_LINE) / 2;
  const turn = (2 * Math.PI) / times;
  const gap = (INK_LINE * 1.7) / radius;
  const pointAt = (angle: number) =>
    `${round(CENTER + radius * Math.cos(angle))} ${round(CENTER + radius * Math.sin(angle))}`;
  const start = -Math.PI / 2 + index * turn + gap / 2;
  return `M${pointAt(start)}A${radius} ${radius} 0 0 1 ${pointAt(start + turn - gap)}`;
};

const ringOf = (times: number) => {
  if (times === 1) {
    return `<circle class="seal-open" cx="${CENTER}" cy="${CENTER}" r="${CENTER - INK_LINE / 2}" stroke-width="${OPEN_LINE}"/>`;
  }
  return Array.from(
    { length: times },
    (_, index) =>
      `<path class="seal-arc" d="${arcPath({ index, times })}" stroke-width="${OPEN_LINE}"/>`,
  ).join('');
};

interface SealParams {
  stamp: StampName;
  /** What a screen reader says. Without it the seal is only a drawing. */
  label?: string;
  isDone?: boolean;
  /** How many presses the day asks for. */
  times?: number;
  className?: string;
}

const drawing = ({ stamp, times }: { stamp: StampName; times: number }) => {
  const inset = (SIZE * (1 - STAMP_RATIO)) / 2;
  const place = `transform="translate(${inset} ${inset}) scale(${STAMP_RATIO})"`;
  const path = pathOf(stamp);
  return `<svg viewBox="0 0 ${SIZE} ${SIZE}" aria-hidden="true">
<g class="seal-ring">${ringOf(times)}</g>
<g ${place}><path class="seal-ghost" data-shape d="${path}" fill-rule="evenodd"/>${times === 1 ? '' : `<path class="seal-level" d="${path}" fill-rule="evenodd"/>`}</g>
<g class="seal-disc"><circle cx="${CENTER}" cy="${CENTER}" r="${CENTER}"/><g ${place}><path class="seal-carving" data-shape d="${path}" fill-rule="evenodd"/></g></g>
<g transform="translate(${BADGE.center} ${BADGE.center})"><g class="seal-badge"><path class="seal-margin" d="${badgePath(BADGE.radius + BADGE.margin)}"/><path d="${badgePath(BADGE.radius)}"/><path class="seal-check" d="${checkPath}" pathLength="1" stroke-width="${BADGE.radius * 0.24}"/></g></g>
</svg>`;
};

/** A seal that somebody can press. */
export const seal = ({ stamp, label, isDone = false, times = 1, className = '' }: SealParams) =>
  `<button type="button" class="seal ${className}" data-seal data-times="${times}" aria-pressed="${isDone}"${label === undefined ? '' : ` aria-label="${label}"`}>${drawing({ stamp, times })}</button>`;

/** A seal that is only looked at. */
export const stillSeal = ({ stamp, isDone = false, times = 1, className = '' }: SealParams) =>
  `<span class="seal ${className}" data-times="${times}"${isDone ? ' data-done' : ''}>${drawing({ stamp, times })}</span>`;

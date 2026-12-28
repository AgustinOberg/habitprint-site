import { all, wantsLessMotion, watchVisibility } from '@/client/dom';

/** The board of an edge, which is stretched to the width of the page. */
const SIZE = 100;
const STEP = 2.5;
/** Two waves of different lengths never repeat the same shape. */
const LONG_WAVE = { count: 1.25, part: 0.3, period: 5200 } as const;
const SHORT_WAVE = { count: 2.9, part: 0.13, period: -3700 } as const;
/** The part of the screen that a paper goes up before its edge is flat. */
const SETTLES_IN = 0.72;
/** How much of the way to its height the ink goes in each frame. */
const VISCOSITY = 0.14;

const waveAt = ({ x, now }: { x: number; now: number }) =>
  [LONG_WAVE, SHORT_WAVE].reduce(
    (height, { count, part, period }) =>
      height + part * Math.sin((x / SIZE) * count * Math.PI * 2 + (now / period) * Math.PI * 2),
    0.5,
  );

const edgeAt = ({ height, now }: { height: number; now: number }) => {
  let path = `M0 ${SIZE}`;
  for (let x = 0; x <= SIZE; x += STEP) {
    path += `L${x} ${(SIZE * (1 - height * waveAt({ x, now }))).toFixed(2)}`;
  }
  return `${path}L${SIZE} ${SIZE}Z`;
};

const startOne = (tide: HTMLElement) => {
  const path = tide.querySelector('path');
  if (path === null) return;
  let isVisible = false;
  let height = 1;

  /** The whole height at the bottom of the screen, and nothing once the paper is in place. */
  const wantedHeight = () => {
    const risen = 1 - tide.getBoundingClientRect().bottom / window.innerHeight;
    return Math.min(1, Math.max(0, 1 - risen / SETTLES_IN));
  };

  const draw = (now: number) => {
    height += (wantedHeight() - height) * VISCOSITY;
    path.setAttribute('d', height < 0.004 ? '' : edgeAt({ height, now }));
    if (isVisible) requestAnimationFrame(draw);
  };

  watchVisibility({
    element: tide,
    onChange: (isNowVisible) => {
      const wasVisible = isVisible;
      isVisible = isNowVisible;
      if (!isVisible || wasVisible) return;
      height = wantedHeight();
      requestAnimationFrame(draw);
    },
  });
};

/** The papers come in with a wet edge. Whoever asks for less motion gets them already flat. */
export const startTides = () => {
  if (wantsLessMotion()) return;
  for (const tide of all('[data-tide]')) startOne(tide);
};

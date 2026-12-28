import { watchVisibility } from '@/client/dom';
import { burst } from '@/client/ink-burst';

/** The surface of the ink, on the board of 100 by 100 of a stamp. */
const WAVE = { height: 1.8, count: 1.5, period: 2600, step: 4 } as const;
const SIZE = 100;
/** The ink starts to rise and is full a little inside of the scroll, so both ends can be seen. */
const RISE = { from: 0.06, to: 0.86 } as const;

/** Where the ink stays when the page doesn't move with the scroll, for who asks for less motion. */
const STILL_LEVEL = 0.62;

const surfaceAt = ({ level, now }: { level: number; now: number }) => {
  // Both ends are flat: there is nothing to move when it is empty, and nowhere to go when it is full.
  const height = WAVE.height * Math.min(1, level * 12, (1 - level) * 12);
  const top = SIZE * (1 - level);
  const phase = (now / WAVE.period) * Math.PI * 2;
  let path = `M0 ${SIZE}`;
  for (let x = 0; x <= SIZE; x += WAVE.step) {
    const y = top + height * Math.sin((x / SIZE) * WAVE.count * Math.PI * 2 + phase);
    path += `L${x} ${y.toFixed(2)}`;
  }
  return `${path}L${SIZE} ${SIZE}Z`;
};

const clockOf = (seconds: number) =>
  `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

export const startTimer = () => {
  const timer = document.querySelector<HTMLElement>('[data-timer]');
  const ink = timer?.querySelector<SVGPathElement>('[data-timer-ink]');
  const clock = timer?.querySelector<HTMLElement>('[data-timer-clock]');
  const stamp = timer?.querySelector<SVGPathElement>('.timer-ghost');
  if (!timer || !ink || !clock || !stamp) return;

  const total = Number(timer.dataset.minutes) * 60;
  const digits = [...clock.children];
  let isVisible = false;
  let isDone = false;

  const levelOf = () => {
    const { top, height } = timer.getBoundingClientRect();
    const room = height - window.innerHeight;
    if (room < 1) return STILL_LEVEL;
    const scrolled = -top / room;
    return Math.min(1, Math.max(0, (scrolled - RISE.from) / (RISE.to - RISE.from)));
  };

  const finish = (isNowDone: boolean) => {
    if (isDone === isNowDone) return;
    isDone = isNowDone;
    timer.classList.toggle('is-done', isDone);
    if (!isDone) return;
    burst({
      from: stamp.getBoundingClientRect(),
      shape: stamp.getAttribute('d') ?? '',
      color: getComputedStyle(timer).color,
    });
  };

  const draw = (now: number) => {
    const level = levelOf();
    ink.setAttribute('d', surfaceAt({ level, now }));
    for (const [index, digit] of [...clockOf(Math.ceil(total * (1 - level)))].entries()) {
      const place = digits[index];
      if (place && place.textContent !== digit) place.textContent = digit;
    }
    finish(level === 1);
    if (isVisible) requestAnimationFrame(draw);
  };

  watchVisibility({
    element: timer,
    onChange: (isNowVisible) => {
      const wasVisible = isVisible;
      isVisible = isNowVisible;
      if (isVisible && !wasVisible) requestAnimationFrame(draw);
    },
  });
};

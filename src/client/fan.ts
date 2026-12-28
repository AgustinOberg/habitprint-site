import { all, wantsLessMotion, watchVisibility } from '@/client/dom';

/** The part of the screen that the cards go up while they open. */
const OPENS = { from: 0.98, to: 0.38 } as const;
/** How far from the middle a card is when it leans as much as it can, as a part of the width of the list. */
const REACH = 0.62;
const LEAN = 5;
const DROP = 34;
const WIDE = 1000;
/** Closed cards are not exactly one on top of the other. */
const CLOSED = 0.16;

const clamped = (value: number) => Math.min(1, Math.max(-1, value));
const eased = (progress: number) => 1 - (1 - progress) ** 3;

/** The screens of the app open like a hand of cards, and lean as they go away from the middle. */
export const startFan = () => {
  const fan = document.querySelector<HTMLElement>('[data-fan]');
  if (fan === null || wantsLessMotion()) return;
  const cards = all('li', fan);
  let isVisible = false;
  let drawnAt = '';

  // A wide screen fits many cards, so the hand opens from the one in the middle.
  if (fan.clientWidth > WIDE) fan.scrollLeft = (fan.scrollWidth - fan.clientWidth) / 2;

  const draw = () => {
    const { top } = fan.getBoundingClientRect();
    const { scrollLeft, clientWidth: width } = fan;
    const state = `${Math.round(top)} ${Math.round(scrollLeft)} ${width}`;
    if (state !== drawnAt) {
      drawnAt = state;
      const risen = top / window.innerHeight;
      const open = eased(Math.max(0, clamped((OPENS.from - risen) / (OPENS.from - OPENS.to))));
      for (const card of cards) {
        const fromMiddle = card.offsetLeft + card.offsetWidth / 2 - scrollLeft - width / 2;
        const away = clamped(fromMiddle / (width * REACH));
        const shift = -fromMiddle * (1 - open) * (1 - CLOSED);
        const drop = DROP * away ** 2;
        card.style.transform = `translate(${shift.toFixed(1)}px, ${drop.toFixed(1)}px) rotate(${(LEAN * away).toFixed(2)}deg)`;
      }
    }
    if (isVisible) requestAnimationFrame(draw);
  };

  watchVisibility({
    element: fan,
    onChange: (isNowVisible) => {
      const wasVisible = isVisible;
      isVisible = isNowVisible;
      if (isVisible && !wasVisible) requestAnimationFrame(draw);
    },
  });
};

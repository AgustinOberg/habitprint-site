import { all, wantsLessMotion, whenSeen } from '@/client/dom';

const HALF_TURN = 180;
/** How much a stamp turns for each pixel that a finger moves. */
const TURN_PER_PIXEL = 0.8;
/** How much it leans towards a mouse that is over it, in degrees. */
const LEAN = 16;
/** How far a flick carries it, for each pixel per millisecond. */
const CARRY = 140;
/** Less than this is a press, and not a drag. */
const SMALLEST_DRAG = 6;
/** In milliseconds, between a stamp and the one next to it. */
const GLUE_STEP = 130;

const startTurning = (award: HTMLElement) => {
  const turner = award.querySelector<HTMLElement>('.award-turner');
  if (turner === null) return;
  let angle = 0;
  let grabbedAt: { x: number; angle: number } | null = null;
  let last = { x: 0, time: 0, speed: 0 };
  let wasDragged = false;

  const turnTo = (next: number) => {
    angle = next;
    turner.style.transform = `rotateY(${angle}deg)`;
  };

  const leanTo = ({ clientX, clientY }: PointerEvent) => {
    const { left, top, width, height } = award.getBoundingClientRect();
    const across = (clientX - left) / width - 0.5;
    const down = (clientY - top) / height - 0.5;
    turner.style.transform = `rotateX(${-down * LEAN}deg) rotateY(${angle + across * LEAN}deg)`;
  };

  award.addEventListener('pointermove', (event) => {
    if (grabbedAt === null && event.pointerType === 'mouse' && !wantsLessMotion()) leanTo(event);
  });
  award.addEventListener('pointerleave', () => {
    if (grabbedAt === null) turnTo(angle);
  });

  award.addEventListener('pointerdown', ({ clientX, timeStamp }) => {
    grabbedAt = { x: clientX, angle };
    last = { x: clientX, time: timeStamp, speed: 0 };
    wasDragged = false;
  });

  award.addEventListener('pointermove', ({ clientX, timeStamp, pointerId }) => {
    if (grabbedAt === null) return;
    const moved = clientX - grabbedAt.x;
    if (!wasDragged && Math.abs(moved) < SMALLEST_DRAG) return;
    if (!wasDragged) {
      wasDragged = true;
      award.setPointerCapture(pointerId);
      award.classList.add('is-grabbed');
    }
    const time = Math.max(1, timeStamp - last.time);
    last = { x: clientX, time: timeStamp, speed: (clientX - last.x) / time };
    turnTo(grabbedAt.angle + moved * TURN_PER_PIXEL);
  });

  const release = () => {
    if (grabbedAt === null) return;
    grabbedAt = null;
    award.classList.remove('is-grabbed');
    if (wasDragged) turnTo(Math.round((angle + last.speed * CARRY) / HALF_TURN) * HALF_TURN);
  };
  award.addEventListener('pointerup', release);
  award.addEventListener('pointercancel', release);

  award.addEventListener('click', () => {
    if (!wasDragged) turnTo(angle + HALF_TURN);
    wasDragged = false;
  });
};

export const startAwards = () => {
  for (const [index, award] of all('[data-award]').entries()) {
    startTurning(award);
    void whenSeen({ element: award, threshold: 0.4 }).then(() => {
      setTimeout(() => award.classList.add('is-glued'), (index % 3) * GLUE_STEP);
    });
  }
};

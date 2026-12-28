import { all, wantsLessMotion, whenSeen } from '@/client/dom';
import { listenToPresses, press } from '@/client/seals';

/** The habits that the finger prints, by their place. The rest are for the visitor. */
const SHOWN = [0, 1, 3];
/** In milliseconds. The month is printed first, and then the finger comes. */
const TIMES = { beforeFinger: 1700, travel: 620, touch: 150, look: 620 } as const;
const PRESSED_SCALE = 0.74;

const pause = (time: number) => new Promise((resolve) => setTimeout(resolve, time));
const isOpen = (seal: Element) => seal.getAttribute('aria-pressed') === 'false';

/** Shows how the app is used, until the visitor puts a finger on it. */
export const startPhone = () => {
  const phone = document.querySelector<HTMLElement>('[data-phone]');
  const finger = phone?.querySelector<HTMLElement>('[data-finger]');
  const hint = phone?.querySelector<HTMLElement>('[data-phone-hint]');
  if (!phone || !finger || !hint) return;
  const seals = all<HTMLButtonElement>('[data-seal]', phone);
  const invitation = hint.textContent;
  let isTaken = false;

  /** The next open seal breathes, so it is clear what can be pressed. */
  const invite = () => {
    const next = seals.find(isOpen);
    for (const seal of seals) seal.classList.toggle('is-waiting', seal === next);
  };

  const take = () => {
    if (isTaken) return;
    isTaken = true;
    finger.classList.remove('is-shown');
    invite();
  };

  const placeOf = (seal: Element) => {
    const { left, top, width, height } = seal.getBoundingClientRect();
    const screen = finger.offsetParent?.getBoundingClientRect() ?? phone.getBoundingClientRect();
    const half = finger.offsetWidth / 2;
    return `translate(${left + width / 2 - screen.left - half}px, ${top + height / 2 - screen.top - half}px)`;
  };

  const show = async () => {
    await pause(TIMES.beforeFinger);
    if (isTaken) return;
    finger.classList.add('is-shown');
    for (const index of SHOWN) {
      const seal = seals[index];
      if (seal === undefined || isTaken) return;
      const place = placeOf(seal);
      finger.style.transform = place;
      await pause(TIMES.travel);
      if (isTaken) return;
      finger.animate([{}, { transform: `${place} scale(${PRESSED_SCALE})` }, {}], {
        duration: TIMES.touch * 2,
        easing: 'ease-out',
      });
      await pause(TIMES.touch);
      if (isTaken) return;
      press({ seal, isByHand: false });
      await pause(TIMES.look);
    }
    take();
  };

  // Before the seal hears its own press, so the finger never presses at the same time.
  phone.addEventListener('click', take, { capture: true });
  listenToPresses({
    inside: phone,
    onPress: () => {
      const isDone = !seals.some(isOpen);
      hint.textContent = isDone ? (hint.dataset.done ?? '') : invitation;
      if (isTaken) invite();
    },
  });

  if (wantsLessMotion()) {
    take();
    return;
  }
  void whenSeen({ element: phone, margin: '0px 0px -40% 0px' }).then(show);
};

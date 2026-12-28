/** Every element of a kind inside of another one, already with its type. */
export const all = <T extends Element = HTMLElement>(
  selector: string,
  inside: ParentNode = document,
) => [...inside.querySelectorAll<T>(selector)];

const stillness = window.matchMedia('(prefers-reduced-motion: reduce)');

/** Read each time, because it can change while the page is open. */
export const wantsLessMotion = () => stillness.matches;

interface VisibleParams {
  element: Element;
  /** The part of the element that has to be on the screen. */
  threshold?: number;
  /** Makes the screen larger or smaller, as in an `IntersectionObserver`. */
  margin?: string;
  onChange: (isVisible: boolean) => void;
}

export const watchVisibility = ({
  element,
  threshold = 0,
  onChange,
}: Omit<VisibleParams, 'margin'>) => {
  const observer = new IntersectionObserver(
    (entries) => {
      const last = entries.at(-1);
      if (last !== undefined) onChange(last.isIntersecting);
    },
    { threshold },
  );
  observer.observe(element);
};

/** Calls once, the first time that an element is on the screen. */
export const whenSeen = ({
  element,
  threshold = 0,
  margin = '0px',
}: Omit<VisibleParams, 'onChange'>) =>
  new Promise<void>((resolve) => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some(({ isIntersecting }) => isIntersecting)) return;
        observer.disconnect();
        resolve();
      },
      { threshold, rootMargin: margin },
    );
    observer.observe(element);
  });

/** Plays an animation of the style sheet again, even when it already ran. */
export const replay = ({ element, name }: { element: Element; name: string }) => {
  element.classList.remove(name);
  void element.getBoundingClientRect();
  element.classList.add(name);
};

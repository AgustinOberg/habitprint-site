import { bestMatch, type Subject } from '@/client/best-match';
import { all, replay, wantsLessMotion, watchVisibility, whenSeen } from '@/client/dom';
import { press, reopen } from '@/client/seals';
import { showColors, showName, showShape } from '@/client/visitor';

interface StampWords {
  fillerWords: string;
  subjects: Subject<string>[];
}

interface StampBox extends StampWords {
  shapes: Record<string, string>;
}

/** In milliseconds: between two letters of an example, and with the whole example written. */
const TYPING = { letter: 75, erased: 38, rest: 2200 } as const;
const SPREAD_TIME = 520;
/** The largest letters, as a part of the line that they are written on. */
const LARGEST = 0.7;
/** What has no stamp of its own gets the one of the app. */
const BLANK_STAMP = 'flower';

const fetchBox = async ({ assets, lang }: { assets: string; lang: string }): Promise<StampBox> => {
  const [shapes, words] = await Promise.all([
    fetch(`${assets}stamp-shapes.json`).then((response) => response.json()),
    fetch(`${assets}stamp-words.${lang}.json`).then((response) => response.json()),
  ]);
  return { shapes, ...(words as StampWords) };
};

const pause = (time: number) => new Promise((resolve) => setTimeout(resolve, time));

/** Keeps what is written on one line, as large as it can be. */
const createFitter = (input: HTMLInputElement) => {
  const context = document.createElement('canvas').getContext('2d');
  return () => {
    if (context === null) return;
    const largest = (input.parentElement?.clientHeight ?? 0) * LARGEST;
    context.font = `100px ${getComputedStyle(input).fontFamily}`;
    const width = context.measureText(`${input.value}.`).width / 100;
    input.style.setProperty('--size', `${Math.min(largest, input.clientWidth / width)}px`);
  };
};

export const startWriter = ({ assets, lang }: { assets: string; lang: string }) => {
  const writer = document.querySelector<HTMLElement>('[data-writer]');
  const input = writer?.querySelector<HTMLInputElement>('[data-writer-input]');
  const spread = writer?.querySelector<HTMLElement>('[data-spread]');
  const seal = writer?.querySelector<HTMLButtonElement>('[data-seal]');
  if (!writer || !input || !spread || !seal) return;

  const fit = createFitter(input);
  let box: StampBox | null = null;
  let shown = 'runner';
  let isVisible = false;
  let isTaken = false;
  /** The last example that was written, or that is being written. */
  let example = input.value;

  const chooseStamp = () => {
    if (box === null) return;
    const { shapes, subjects, fillerWords } = box;
    const stamp = bestMatch({ text: input.value, subjects, fillerWords })?.id ?? BLANK_STAMP;
    if (stamp === shown) return;
    shown = stamp;
    showShape(shapes[stamp] ?? '');
    replay({ element: seal, name: 'is-carved' });
  };

  const write = (text: string) => {
    input.value = text;
    fit();
    chooseStamp();
    showName(text.trim() === '' ? '…' : text.trim());
  };

  const typeExamples = async () => {
    const examples: string[] = JSON.parse(writer.dataset.examples ?? '[]');
    for (let turn = 0; !isTaken; turn = (turn + 1) % examples.length) {
      await pause(TYPING.rest);
      while (!isVisible && !isTaken) await pause(400);
      while (input.value !== '' && !isTaken) {
        write(input.value.slice(0, -1));
        await pause(TYPING.erased);
      }
      if (!isTaken) example = examples[turn] ?? '';
      for (let length = 1; length <= example.length && !isTaken; length += 1) {
        write(example.slice(0, length));
        await pause(TYPING.letter);
      }
    }
  };

  /** The examples stop for good once the visitor does something here, and never in the middle of a word. */
  const take = () => {
    if (isTaken) return;
    isTaken = true;
    write(example);
  };

  input.addEventListener('focus', () => {
    if (isTaken) return;
    take();
    input.select();
  });
  // Before the seal hears its own press, so it prints the whole word.
  seal.addEventListener('click', take, { capture: true });
  input.addEventListener('input', () => {
    write(input.value);
    reopen(seal);
  });
  input.addEventListener('keydown', ({ key, isComposing }) => {
    if (key !== 'Enter' || isComposing) return;
    input.blur();
    if (seal.getAttribute('aria-pressed') === 'false') press({ seal });
  });

  /** The new paper grows from the color that was pressed until it covers the old one. */
  const changePaper = async (ink: HTMLInputElement) => {
    const { paper = '', ink: color = '', tint = '' } = ink.dataset;
    const colors = { paper, ink: color, tint };
    take();
    if (!wantsLessMotion()) {
      const area = writer.getBoundingClientRect();
      const dot = ink.getBoundingClientRect();
      const x = dot.left + dot.width / 2 - area.left;
      const y = dot.top + dot.height / 2 - area.top;
      const radius = Math.hypot(Math.max(x, area.width - x), Math.max(y, area.height - y));
      spread.style.background = paper;
      writer.style.setProperty('--ink', color);
      writer.style.setProperty('--tint', tint);
      await spread.animate(
        [
          { clipPath: `circle(0 at ${x}px ${y}px)` },
          { clipPath: `circle(${radius}px at ${x}px ${y}px)` },
        ],
        { duration: SPREAD_TIME, easing: 'cubic-bezier(0.32, 0.02, 0.2, 1)' },
      ).finished;
      // Another color may have been chosen while this one was growing.
      if (!ink.checked) return;
    }
    showColors(colors);
  };

  for (const ink of all<HTMLInputElement>('[name=ink]', writer)) {
    ink.addEventListener('change', () => void changePaper(ink));
  }

  watchVisibility({
    element: writer,
    onChange: (isNowVisible) => {
      isVisible = isNowVisible;
    },
  });

  void whenSeen({ element: writer }).then(async () => {
    box = await fetchBox({ assets, lang });
    chooseStamp();
    if (!wantsLessMotion()) void typeExamples();
  });

  void document.fonts.ready.then(fit);
  window.addEventListener('resize', fit);
};

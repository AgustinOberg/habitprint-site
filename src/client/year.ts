import { palettes, type PaletteName } from '@/art/palettes';
import { tiltAt } from '@/art/stamp';
import { wantsLessMotion, whenSeen } from '@/client/dom';

/** A quilt of small papers, one for each print, that covers itself again and again as the year goes by. */

interface Cloth {
  paper: string;
  ink: string;
  shape: Path2D;
}

const HABITS: { stamp: string; color: PaletteName }[] = [
  { stamp: 'book', color: 'tangerine' },
  { stamp: 'lotus', color: 'lilac' },
  { stamp: 'moon', color: 'night' },
  { stamp: 'apple', color: 'rose' },
  { stamp: 'dumbbell', color: 'lime' },
  { stamp: 'guitar', color: 'bone' },
  { stamp: 'pottedPlant', color: 'forest' },
  { stamp: 'drop', color: 'sky' },
];

/** In milliseconds. */
const DURATION = 5200;
const LANDING = 260;
const STAMP_RATIO = 0.62;
/** A print starts this much larger than its place. */
const FALL_SCALE = 1.7;
/** The side that a paper is meant to have, for a phone and for a wide screen. */
const SIDE = { least: 64, most: 104, partOfWidth: 0.0625 } as const;

const easeIn = (progress: number) => progress ** 2.4;
const easeOut = (progress: number) => 1 - (1 - progress) ** 3;

/** Steps that visit every place before they repeat one, in an order that looks random. */
const shuffled = (count: number) =>
  Array.from({ length: count }, (_, index) => ({ index, key: Math.sin(index * 91.7 + 3.1) * 1e4 }))
    .map(({ index, key }) => ({ index, key: key - Math.floor(key) }))
    .sort((first, second) => first.key - second.key)
    .map(({ index }) => index);

export const startYear = ({ assets, lang }: { assets: string; lang: string }) => {
  const year = document.querySelector<HTMLElement>('[data-year]');
  const canvas = year?.querySelector<HTMLCanvasElement>('[data-quilt]');
  const counter = year?.querySelector<HTMLElement>('[data-year-count]');
  const context = canvas?.getContext('2d');
  if (!year || !canvas || !counter || !context) return;

  const total = Number(year.dataset.prints);
  const format = new Intl.NumberFormat(lang, { useGrouping: 'always' });
  let cloths: Cloth[] = [];
  let run = 0;
  // It counts from nothing when it is seen, so the whole number can't be there before.
  if (!wantsLessMotion()) counter.textContent = format.format(0);

  const measure = () => {
    const ratio = Math.min(2, window.devicePixelRatio);
    const { clientWidth: width, clientHeight: height } = canvas;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const wanted = Math.min(SIDE.most, Math.max(SIDE.least, width * SIDE.partOfWidth));
    const columns = Math.round(width / wanted);
    const side = width / columns;
    return { columns, side, places: columns * Math.ceil(height / side) };
  };

  interface PaperParams {
    place: number;
    print: number;
    columns: number;
    side: number;
    /** From the air to the paper, from 0 to 1. */
    landed?: number;
  }

  const drawPaper = ({ place, print, columns, side, landed = 1 }: PaperParams) => {
    const cloth = cloths[(print * 5 + Math.floor(print / 8)) % cloths.length];
    if (cloth === undefined) return;
    const x = (place % columns) * side;
    const y = Math.floor(place / columns) * side;
    context.save();
    context.fillStyle = cloth.paper;
    // Half a pixel more hides the seam between two papers.
    context.fillRect(x, y, side + 0.5, side + 0.5);
    context.translate(x + side / 2, y + side / 2);
    context.rotate((tiltAt(print) * Math.PI) / 180);
    const scale = ((side * STAMP_RATIO) / 100) * (FALL_SCALE + (1 - FALL_SCALE) * easeOut(landed));
    context.scale(scale, scale);
    context.translate(-50, -50);
    context.fillStyle = cloth.ink;
    context.globalAlpha = Math.min(1, landed * 2);
    context.fill(cloth.shape, 'evenodd');
    context.restore();
  };

  const showWhole = () => {
    run += 1;
    const { columns, side, places } = measure();
    for (const [print, place] of shuffled(places).entries()) {
      drawPaper({ place, print, columns, side });
    }
    counter.textContent = format.format(total);
  };

  const play = () => {
    if (wantsLessMotion()) {
      showWhole();
      return;
    }
    run += 1;
    const thisRun = run;
    const { columns, side, places } = measure();
    context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    const order = shuffled(places);
    const falling: { print: number; place: number; at: number }[] = [];
    const start = performance.now();
    let printed = 0;

    const draw = (now: number) => {
      // A newer run, or another size of the window, took the paper.
      if (thisRun !== run) return;
      const progress = Math.min(1, (now - start) / DURATION);
      const reached = Math.max(1, Math.round(total * easeIn(progress)));
      // The quilt has fewer places than prints, so it counts all of them and shows the last ones.
      const shownUntil = Math.round((reached / total) * places * 2);
      while (printed < shownUntil) {
        falling.push({ print: printed, place: order[printed % places] ?? 0, at: now });
        printed += 1;
      }
      for (const { print, place, at } of falling) {
        drawPaper({ place, print, columns, side, landed: Math.min(1, (now - at) / LANDING) });
      }
      while (falling[0] !== undefined && now - falling[0].at >= LANDING) falling.shift();
      counter.textContent = format.format(reached);
      if (progress < 1 || falling.length > 0) requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
  };

  void whenSeen({ element: counter, threshold: 0.5 }).then(async () => {
    const shapes: Record<string, string> = await fetch(`${assets}stamp-shapes.json`).then(
      (response) => response.json(),
    );
    cloths = HABITS.map(({ stamp, color }) => ({
      ...palettes[color],
      shape: new Path2D(shapes[stamp]),
    }));
    play();
    year.querySelector('[data-year-again]')?.addEventListener('click', play);
    let width = canvas.clientWidth;
    window.addEventListener('resize', () => {
      // The bars of a phone change the height of the window while it scrolls, and that is not a new size.
      if (canvas.clientWidth === width) return;
      width = canvas.clientWidth;
      showWhole();
    });
  });
};

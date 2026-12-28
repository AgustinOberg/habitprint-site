import { paperStyle, palettes, type PaletteName } from '@/art/palettes';
import { tiltAt, type SharedStamp } from '@/art/stamp';

/** An award as a postage stamp, with the measures of the app. */

const WIDTH = 120;
const HEIGHT = 150;
const HOLES_ACROSS = 12;
const PITCH = WIDTH / HOLES_ACROSS;
const HOLE_RADIUS = PITCH * 0.31;
const FRAME = 9;
const MARGIN = 15.6;
/** The square at the bottom where the prints go. */
const ART = { size: WIDTH - MARGIN * 2, top: HEIGHT - MARGIN - (WIDTH - MARGIN * 2) } as const;
const POSTMARK = { x: 90, y: 27, radius: 20.4, waves: [-10, -3.4, 3.4, 10] } as const;

const round = (value: number) => Math.round(value * 100) / 100;

/** One side of the paper, with a bite where each hole was. */
const side = ({ length, dx, dy }: { length: number; dx: number; dy: number }) => {
  const straight = PITCH / 2 - HOLE_RADIUS;
  const line = `l${round(dx * straight)} ${round(dy * straight)}`;
  const hole = `a${HOLE_RADIUS} ${HOLE_RADIUS} 0 0 0 ${round(dx * HOLE_RADIUS * 2)} ${round(dy * HOLE_RADIUS * 2)}`;
  return `${line}${hole}${line}`.repeat(length / PITCH);
};

const PERFORATED_PAPER = `M0 0${side({ length: WIDTH, dx: 1, dy: 0 })}${side({ length: HEIGHT, dx: 0, dy: 1 })}${side({ length: WIDTH, dx: -1, dy: 0 })}${side({ length: HEIGHT, dx: 0, dy: -1 })}Z`;

interface Place {
  stamp: SharedStamp;
  /** Its center, in parts of the square of the prints. */
  x: number;
  y: number;
  /** Its side, in the same parts. */
  size: number;
  tilt: number;
}

export type AwardArt =
  /** So many prints in rows, each one with its stamps. */
  | { kind: 'rows'; rows: SharedStamp[][] }
  /** A ring of prints around their number. */
  | { kind: 'ring'; stamp: SharedStamp; count: number }
  /** A cloth that leaves out every other print. */
  | { kind: 'cloth'; stamp: SharedStamp; columns: number };

const placesOf = (art: AwardArt): Place[] => {
  switch (art.kind) {
    case 'rows': {
      const longest = Math.max(...art.rows.map((row) => row.length));
      const cell = 1 / Math.max(longest, art.rows.length);
      return art.rows.flatMap((row, line) =>
        row.map((stamp, index) => ({
          stamp,
          x: 0.5 + (index - (row.length - 1) / 2) * cell,
          y: 1 - (art.rows.length - line - 0.5) * cell,
          size: cell * 0.86,
          tilt: tiltAt(line * 7 + index),
        })),
      );
    }
    case 'ring': {
      return Array.from({ length: art.count }, (_, index) => {
        const angle = (index / art.count) * 2 * Math.PI - Math.PI / 2;
        return {
          stamp: art.stamp,
          x: 0.5 + 0.38 * Math.cos(angle),
          y: 0.5 + 0.38 * Math.sin(angle),
          size: 0.24,
          tilt: (index / art.count) * 360,
        };
      });
    }
    case 'cloth': {
      const cell = 1 / art.columns;
      return Array.from({ length: art.columns ** 2 }, (_, index) => ({
        column: index % art.columns,
        row: Math.floor(index / art.columns),
      }))
        .filter(({ column, row }) => (column + row) % 2 === 0)
        .map(({ column, row }) => ({
          stamp: art.stamp,
          x: (column + 0.5) * cell,
          y: (row + 0.5) * cell,
          size: cell * 1.06,
          tilt: tiltAt(row * art.columns + column),
        }));
    }
  }
};

const printAt = ({ stamp, x, y, size, tilt }: Place) => {
  const side = size * ART.size;
  const left = MARGIN + x * ART.size;
  const top = ART.top + y * ART.size;
  return `<use href="#stamp-${stamp}" x="${round(-side / 2)}" y="${round(-side / 2)}" width="${round(side)}" height="${round(side)}" transform="translate(${round(left)} ${round(top)}) rotate(${round(tilt)})"/>`;
};

const wave = (offset: number) => {
  const start = POSTMARK.x + Math.sqrt(POSTMARK.radius ** 2 - offset ** 2) + 2.5;
  const crests = Array.from({ length: 4 }, (_, index) => `q3 ${index % 2 === 0 ? -3 : 3} 6 0`);
  return `M${round(start)} ${POSTMARK.y + offset}${crests.join('')}`;
};

const postmark = ({ day, year }: { day: string; year: string }) =>
  `<g class="postmark"><circle cx="${POSTMARK.x}" cy="${POSTMARK.y}" r="${POSTMARK.radius}"/><circle cx="${POSTMARK.x}" cy="${POSTMARK.y}" r="${POSTMARK.radius * 0.66}"/><path d="${POSTMARK.waves.map(wave).join('')}"/><text x="${POSTMARK.x}" y="${POSTMARK.y - 0.6}" font-size="6.2">${day}</text><text x="${POSTMARK.x}" y="${POSTMARK.y + 6.6}" font-size="6.2">${year}</text></g>`;

export interface Award {
  color: PaletteName;
  art: AwardArt;
  /** Printed at the top, or in the middle of a ring. */
  heading: string;
  day: string;
  year: string;
  /** What it was for, under the stamp. */
  name: string;
  /** What the back says: which one it was, and with which habit. */
  number: string;
  habit: string;
  stamp: SharedStamp;
}

const front = ({ art, heading, day, year }: Award) => {
  const isRing = art.kind === 'ring';
  const isWord = heading.length > 3;
  const title = isRing
    ? `<text class="award-heading" x="${WIDTH / 2}" y="${ART.top + ART.size / 2 + 10}" font-size="28" text-anchor="middle">${heading}</text>`
    : `<text class="award-heading" x="${MARGIN}" y="${isWord ? 31 : 34}" font-size="${isWord ? 12 : 24}">${heading}</text>`;
  return `<svg class="award-face" viewBox="0 0 ${WIDTH} ${HEIGHT}" aria-hidden="true"><defs><clipPath id="perforated"><path d="${PERFORATED_PAPER}"/></clipPath></defs><path class="award-paper" d="${PERFORATED_PAPER}"/><rect class="award-frame" x="${FRAME}" y="${FRAME}" width="${WIDTH - FRAME * 2}" height="${HEIGHT - FRAME * 2}"/>${title}${placesOf(art).map(printAt).join('')}<g clip-path="url(#perforated)">${postmark({ day, year })}</g></svg>`;
};

const back = ({ number, habit, day, year, stamp }: Award) =>
  `<svg class="award-face award-back" viewBox="0 0 ${WIDTH} ${HEIGHT}" aria-hidden="true"><path class="award-paper" d="${PERFORATED_PAPER}"/><g text-anchor="middle"><text class="award-heading" x="60" y="30" font-size="11.5">${number}</text><use class="award-watermark" href="#stamp-${stamp}" x="35" y="42" width="50" height="50"/><text class="award-heading" x="60" y="112" font-size="8.6">${habit}</text><text class="award-date" x="60" y="122" font-size="7">${day} ${year}</text><text class="award-heading" x="60" y="136" font-size="7">HabitPrint</text></g></svg>`;

/** Both sides of an award. Pressing it, or dragging it, turns it over. */
export const postageStamp = ({ award, turn }: { award: Award; turn: string }) =>
  `<button type="button" class="award" data-award style="${paperStyle(palettes[award.color])}" aria-label="${award.name}. ${turn}"><span class="award-turner">${front(award)}${back(award)}</span></button>`;

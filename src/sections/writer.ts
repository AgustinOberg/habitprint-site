import { PALETTE_NAMES, palettes, paperStyle } from '@/art/palettes';
import { pathOf, tiltAt } from '@/art/stamp';
import { seal } from '@/art/seal';
import { printed } from '@/art/words';
import type { SiteText } from '@/text/en';

const WEEKS = 53;
const DAYS = 7;
/** The board of a day in the sheet, and the part of it that its print takes. */
const CELL = 20;
const PRINT_RATIO = 0.86;
/** One day out of so many was missed when the year began, and at the end of it. */
const MISSED = { atFirst: 2.2, atLast: 14 } as const;

/** Looks random and is always the same, so building the site twice gives the same page. */
const noise = (seed: number) => {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
};

const isPrinted = (index: number) => {
  const progress = index / (WEEKS * DAYS);
  const missedOneIn = MISSED.atFirst + (MISSED.atLast - MISSED.atFirst) * progress;
  return noise(index) > 1 / missedOneIn;
};

/** A year of days, one column for each week. Every print uses the same symbol, so one change is all of them. */
const yearSheet = () => {
  const days = Array.from({ length: WEEKS * DAYS }, (_, index) => {
    const x = Math.floor(index / DAYS) * CELL + CELL / 2;
    const y = (index % DAYS) * CELL + CELL / 2;
    if (!isPrinted(index)) return `<circle cx="${x}" cy="${y}" r="1.1"/>`;
    const half = (CELL * PRINT_RATIO) / 2;
    return `<use href="#visitor-stamp" x="${-half}" y="${-half}" width="${half * 2}" height="${half * 2}" transform="translate(${x} ${y}) rotate(${tiltAt(index)})"/>`;
  }).join('');
  return `<svg class="year-sheet" viewBox="0 0 ${WEEKS * CELL} ${DAYS * CELL}" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><symbol id="visitor-stamp" viewBox="0 0 100 100"><path data-visitor-shape d="${pathOf('runner')}" fill-rule="evenodd"/></symbol>${days}</svg>`;
};

const inks = (text: SiteText) =>
  PALETTE_NAMES.map((name) => {
    const { paper, ink, tint } = palettes[name];
    return `<label class="ink" style="--dot:${paper};--dot-ink:${ink}"><input type="radio" name="ink" value="${name}" data-paper="${paper}" data-ink="${ink}" data-tint="${tint}" aria-label="${text.colors[name]}"${name === 'mint' ? ' checked' : ''}><i></i></label>`;
  }).join('');

/** The first step: the visitor writes a habit, and the stamp, the ink and a whole year of it change with the words. */
export const writer = (text: SiteText) => {
  const { heading, title, label, first, examples, message, colors, year } = text.writer;
  return `<section class="paper writer" style="${paperStyle(palettes.mint)}" data-writer data-visitor data-examples='${JSON.stringify(examples)}'>
<div class="spread" data-spread></div>
<div class="writer-words">
${printed({ tag: 'h2', sentence: heading, className: 'huge writer-heading' })}
<div class="writer-step">${printed({ tag: 'h3', sentence: title, className: 'huge-ish', number: 1 })}<p>${message}</p></div>
<div class="writer-line">
${seal({ stamp: 'runner', label: first, className: 'visitor-seal' })}
<input class="writer-input" type="text" value="${first}" aria-label="${label}" maxlength="28" autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false" enterkeyhint="done" data-writer-input>
</div>
<fieldset class="inks"><legend>${colors}</legend>${inks(text)}</fieldset>
<p class="writer-year">${year}</p>
</div>
${yearSheet()}
</section>`;
};

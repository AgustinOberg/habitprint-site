import { page, palettes, paperStyle, type PaletteName } from '@/art/palettes';
import { pathOf, print, tiltAt, type SharedStamp } from '@/art/stamp';
import { seal } from '@/art/seal';
import { printed } from '@/art/words';
import type { SiteText } from '@/text/en';

interface Habit {
  id: keyof SiteText['day']['habits'];
  color: PaletteName;
  stamp: SharedStamp;
  times: number;
  /** The days before today, from the oldest. A day without a print is a dot. */
  past: string;
}

const HABITS: Habit[] = [
  { id: 'fruit', color: 'rose', stamp: 'apple', times: 1, past: 'x·xxx·xxx' },
  { id: 'water', color: 'sky', stamp: 'drop', times: 4, past: 'xxx·xxxxx' },
  { id: 'meditate', color: 'lilac', stamp: 'lotus', times: 1, past: 'xxxxxxxxx' },
];
const DAYS_BEFORE_TODAY = 9;

const dayAt = ({ place, content = '' }: { place: number; content?: string }) =>
  `<i class="${content === '' ? 'dot' : ''}" style="--day:${place}">${content}</i>`;

const today = (content: string) => `<i class="today dot">${content}</i>`;

const band = ({ habit, text }: { habit: Habit; text: SiteText }) => {
  const { name, status } = text.day.habits[habit.id];
  const { stamp, times } = habit;
  const past = [...habit.past].map((day, place) =>
    dayAt({
      place,
      content: day === 'x' ? print({ stamp, tilt: tiltAt(place + habit.id.length) }) : '',
    }),
  );
  return `<li class="paper band" style="${paperStyle(palettes[habit.color])}" data-band data-lands data-status='${JSON.stringify(status)}'>
<h4 class="band-name">${name}</h4>
<p class="band-status">${status[0]}</p>
<div class="band-past" aria-hidden="true">${past.join('')}${today(print({ stamp, tilt: tiltAt(DAYS_BEFORE_TODAY) }))}</div>
${seal({ stamp, label: `${name}, ${text.today}`, times })}
</li>`;
};

/** The habit that the visitor wrote a moment ago, on its first day. */
const visitorBand = (text: SiteText) => {
  const { first } = text.writer;
  const past = Array.from({ length: DAYS_BEFORE_TODAY }, (_, place) => dayAt({ place })).join('');
  const own =
    '<svg class="print" viewBox="0 0 100 100"><path data-visitor-shape d="PATH" fill-rule="evenodd"/></svg>';
  return `<li class="paper band" style="${paperStyle(palettes.mint)}" data-visitor data-band data-lands data-status='${JSON.stringify(text.day.visitorStatus)}'>
<h4 class="band-name" data-visitor-name>${first}</h4>
<p class="band-status">${text.day.visitorStatus[0]}</p>
<div class="band-past" aria-hidden="true">${past}${today(own.replace('PATH', pathOf('runner')))}</div>
${seal({ stamp: 'runner', label: first, className: 'visitor-seal' })}
</li>`;
};

/** The second step: every habit of the day on its own paper, and how many are left. */
export const day = (text: SiteText) => {
  const { left, title, message } = text.day;
  const bands = HABITS.map((habit) => band({ habit, text })).join('');
  return `<section class="paper day" style="${paperStyle(page)}" data-day data-left='${JSON.stringify(left)}'>
<div class="words">
${printed({ tag: 'h3', sentence: title, className: 'huge-ish', number: 2 })}
<div class="aside"><p>${message}</p></div>
</div>
<p class="title day-left"><span aria-live="polite" data-day-left>${left[HABITS.length + 1]}</span></p>
<ul class="bands">${visitorBand(text)}${bands}</ul>
</section>`;
};

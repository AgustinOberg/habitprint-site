import { palettes, paperStyle } from '@/art/palettes';
import { postageStamp, type Award } from '@/art/postage';
import type { SharedStamp } from '@/art/stamp';
import { printed } from '@/art/words';
import type { SiteText } from '@/text/en';

const YEAR = '2026';

const row = (stamp: SharedStamp, count: number) => Array.from({ length: count }, () => stamp);

const awardsOf = ({ awards }: SiteText): Award[] => {
  const { names, habits, months, number, edition } = awards;
  return [
    {
      color: 'tangerine',
      art: { kind: 'rows', rows: [['book']] },
      heading: '1',
      day: `5 ${months.jan}`,
      year: YEAR,
      name: names.first,
      number: `${number} 1`,
      habit: habits.read,
      stamp: 'book',
    },
    {
      color: 'lilac',
      art: { kind: 'ring', stamp: 'lotus', count: 7 },
      heading: '7',
      day: `18 ${months.jan}`,
      year: YEAR,
      name: names.week,
      number: `${number} 4`,
      habit: habits.meditate,
      stamp: 'lotus',
    },
    {
      color: 'lime',
      art: { kind: 'cloth', stamp: 'dumbbell', columns: 10 },
      heading: '50',
      day: `7 ${months.feb}`,
      year: YEAR,
      name: names.fifty,
      number: `${number} 9`,
      habit: habits.train,
      stamp: 'dumbbell',
    },
    {
      color: 'night',
      art: {
        kind: 'rows',
        rows: [
          ['lotus', 'book'],
          ['moon', 'lotus', 'book'],
          ['lotus', 'moon'],
        ],
      },
      heading: '7',
      day: `25 ${months.jan}`,
      year: YEAR,
      name: names.whole,
      number: `${number} 6`,
      habit: habits.sleep,
      stamp: 'moon',
    },
    {
      color: 'rose',
      art: {
        kind: 'rows',
        rows: [row('apple', 7), row('apple', 7), row('apple', 7), row('apple', 7), row('apple', 2)],
      },
      heading: '30',
      day: `30 ${months.apr}`,
      year: YEAR,
      name: names.month,
      number: `${number} 14`,
      habit: habits.fruit,
      stamp: 'apple',
    },
    {
      color: 'sky',
      art: { kind: 'rows', rows: [row('drop', 4), row('drop', 4), row('drop', 4)] },
      heading: edition,
      day: `16 ${months.jan}`,
      year: YEAR,
      name: names.edition,
      number: `${number} 3`,
      habit: habits.water,
      stamp: 'drop',
    },
  ];
};

/** What the app gives back: postage stamps made of the same prints that earned them. */
export const awards = (text: SiteText) => {
  const { title, message, turn } = text.awards;
  return `<section class="paper awards" style="${paperStyle(palettes.bone)}">
<div class="words">
${printed({ tag: 'h2', sentence: title, className: 'huge-ish' })}
<div class="aside"><p>${message}</p></div>
</div>
<ul class="album">${awardsOf(text)
    .map((award) => `<li>${postageStamp({ award, turn })}<span>${award.name}</span></li>`)
    .join('')}</ul>
</section>`;
};

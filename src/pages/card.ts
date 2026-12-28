import { palettes, paperStyle } from '@/art/palettes';
import { print, sharedStamps, tiltAt } from '@/art/stamp';
import { stillSeal } from '@/art/seal';
import { texts, type Lang } from '@/pages/document';

/** The picture that a link to the site shows, 1200 by 630. `card.ts` takes a photo of it. */
export const card = (lang: Lang) => `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><link rel="stylesheet" href="site.css"></head>
<body class="paper card" style="${paperStyle(palettes.tangerine)}">
${sharedStamps()}
<p class="mark">${print({ stamp: 'flower' })}HabitPrint<span>${texts[lang].pad.note}</span></p>
<p class="huge">${texts[lang].hero.title}</p>
<div class="card-week">${[1, 2, 3, 4, 5, 6].map((day) => print({ stamp: 'book', tilt: tiltAt(day) })).join('')}${stillSeal({ stamp: 'book', isDone: true })}</div>
</body></html>`;

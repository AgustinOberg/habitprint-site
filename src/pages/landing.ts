import { page as blank, palettes } from '@/art/palettes';
import { sharedStamps } from '@/art/stamp';
import { tide } from '@/art/tide';
import { SITE_URL, STORES } from '@/links';
import { document, header, pageFooter, pathOf, rootFrom, texts, type Lang } from '@/pages/document';
import { anywhere } from '@/sections/anywhere';
import { awards } from '@/sections/awards';
import { day } from '@/sections/day';
import { help } from '@/sections/help';
import { hero } from '@/sections/hero';
import { pad } from '@/sections/pad';
import { screens } from '@/sections/screens';
import { start } from '@/sections/start';
import { timer } from '@/sections/timer';
import { without } from '@/sections/without';
import { writer } from '@/sections/writer';
import { year } from '@/sections/year';

/** What a search engine reads about the app. It has no ratings, because it has none yet. */
const aboutTheApp = (lang: Lang) =>
  JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'MobileApplication',
    name: 'HabitPrint',
    description: texts[lang].description,
    url: SITE_URL,
    operatingSystem: 'iOS, Android',
    applicationCategory: 'LifestyleApplication',
    inLanguage: ['en', 'es'],
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    sameAs: Object.values(STORES).flatMap(({ url, isOut }) => (isOut ? [url] : [])),
  });

export const landing = (lang: Lang) => {
  const text = texts[lang];
  const page = '';
  const root = rootFrom(pathOf({ lang, page }));
  return document({
    lang,
    page,
    title: text.title,
    description: text.description,
    extra: `<script type="application/ld+json">${aboutTheApp(lang)}</script>
<script>document.documentElement.classList.add('is-live')</script>
<script type="module" src="${root}assets/site.js" onerror="document.documentElement.classList.remove('is-live')"></script>`,
    body: `<body data-assets="${root}assets/">
${sharedStamps()}
<main>
${hero({ text, header: header({ lang, page }) })}
${tide({ paper: palettes.mint, isVisitor: true })}
${writer(text)}
${tide({ paper: blank })}
${day(text)}
${tide({ paper: blank })}
${year({ text, lang })}
${tide({ paper: palettes.plum })}
${timer(text)}
${tide({ paper: palettes.forest })}
${anywhere(text)}
${tide({ paper: palettes.bone })}
${awards(text)}
${tide({ paper: palettes.lilac })}
${screens({ text, lang, root })}
${tide({ paper: palettes.night })}
${without(text)}
${tide({ paper: blank })}
${help(text)}
${tide({ paper: palettes.mint, isVisitor: true })}
${start(text)}
</main>
${pageFooter({ lang, page })}
${pad(text)}
</body>`,
  });
};

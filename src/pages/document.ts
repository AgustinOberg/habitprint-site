import { palettes } from '@/art/palettes';
import { print } from '@/art/stamp';
import { cta } from '@/sections/cta';
import { footer } from '@/sections/footer';
import { IS_OUT_SOMEWHERE, SITE_URL } from '@/links';
import { en, type SiteText } from '@/text/en';
import { es } from '@/text/es';

export const LANGS = ['en', 'es'] as const;
export type Lang = (typeof LANGS)[number];

export const texts: Record<Lang, SiteText> = { en, es };

/** Where a page is, from the root of the site. English is at the root and Spanish is in a folder. */
export const pathOf = ({ lang, page }: { lang: Lang; page: string }) =>
  `${lang === 'en' ? '' : `${lang}/`}${page}`;

/** The way from a page back to the root of the site. */
export const rootFrom = (path: string) => '../'.repeat(path.split('/').length - 1) || './';

interface HeaderParams {
  lang: Lang;
  /** The folder of the page inside of its language, such as `privacy/`. */
  page: string;
}

export const header = ({ lang, page }: HeaderParams) => {
  const text = texts[lang];
  const root = rootFrom(pathOf({ lang, page }));
  const home = `${root}${pathOf({ lang, page: '' })}`;
  const here = page === '' ? '' : home;
  const others = LANGS.filter((other) => other !== lang)
    .map(
      (other) =>
        `<a href="${root}${pathOf({ lang: other, page })}" lang="${other}" hreflang="${other}">${texts[other].languageName}</a>`,
    )
    .join('');
  // There is nothing to jump to until a store has the app.
  const get = IS_OUT_SOMEWHERE
    ? cta({ label: text.pad.get, href: `${here}#get`, className: 'is-small' })
    : '';
  return `<header class="bar"><a class="mark" href="${home}" aria-label="${text.nav.home}">${print({ stamp: 'flower' })}HabitPrint</a><nav><a href="${here}#help">${text.nav.help}</a>${others}${get}</nav></header>`;
};

export const pageFooter = ({ lang, page }: HeaderParams) => {
  const text = texts[lang];
  const root = rootFrom(pathOf({ lang, page }));
  const home = `${root}${pathOf({ lang, page: '' })}`;
  const links = [
    `<a href="${home}">HabitPrint</a>`,
    `<a href="${home}#help">${text.nav.help}</a>`,
    `<a href="${home}privacy/">${text.nav.privacy}</a>`,
  ].join('');
  return footer({ text, links });
};

interface DocumentParams extends HeaderParams {
  title: string;
  description: string;
  body: string;
  /** What goes in the head only on this page. */
  extra?: string;
}

export const document = ({ lang, page, title, description, body, extra = '' }: DocumentParams) => {
  const path = pathOf({ lang, page });
  const root = rootFrom(path);
  const alternates = LANGS.map(
    (other) =>
      `<link rel="alternate" hreflang="${other}" href="${SITE_URL}${pathOf({ lang: other, page })}">`,
  ).join('\n');
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="${palettes.tangerine.paper}">
<link rel="canonical" href="${SITE_URL}${path}">
${alternates}
<link rel="alternate" hreflang="x-default" href="${SITE_URL}${page}">
<link rel="icon" type="image/svg+xml" href="${root}assets/icon.svg">
<link rel="apple-touch-icon" href="${root}assets/icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="HabitPrint">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${SITE_URL}${path}">
<meta property="og:locale" content="${lang === 'es' ? 'es_AR' : 'en_US'}">
<meta property="og:image" content="${SITE_URL}assets/card.${lang}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" as="font" type="font/ttf" href="${root}assets/DelaGothicOne-Regular.ttf" crossorigin>
<link rel="stylesheet" href="${root}assets/site.css">
${extra}
</head>
${body}
</html>
`;
};

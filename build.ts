import { mkdir } from 'node:fs/promises';

import { palettes } from '@/art/palettes';
import shapes from '@/art/stamp-shapes.json';
import { SITE_URL } from '@/links';
import { LANGS, pathOf } from '@/pages/document';
import { landing } from '@/pages/landing';
import { privacy } from '@/pages/privacy';

/** Writes the whole site next to its sources, because GitHub Pages serves the repository as it is. */

const pages = LANGS.flatMap((lang) => [
  { path: pathOf({ lang, page: '' }), html: landing(lang) },
  { path: pathOf({ lang, page: 'privacy/' }), html: privacy(lang) },
]);

const writePages = async () => {
  await mkdir('assets', { recursive: true });
  await Promise.all(pages.map(({ path, html }) => Bun.write(`${path}index.html`, html)));
};

const writeCode = async () => {
  const { success, logs } = await Bun.build({
    entrypoints: ['src/client/site.ts', 'src/styles/site.css'],
    outdir: 'assets',
    naming: '[name].[ext]',
    external: ['*.ttf'],
    minify: true,
  });
  if (!success) throw new AggregateError(logs, 'The code of the site has errors');
};

/** The stamps and their words are only read once somebody gets close to writing a habit. */
const writeStamps = async () => {
  await Bun.write('assets/stamp-shapes.json', JSON.stringify(shapes));
  for (const lang of LANGS) {
    const words = await Bun.file(`src/text/stamp-words.${lang}.json`).json();
    await Bun.write(`assets/stamp-words.${lang}.json`, JSON.stringify(words));
  }
};

const writeIcon = () => {
  const { paper, ink } = palettes.tangerine;
  return Bun.write(
    'assets/icon.svg',
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="22" fill="${paper}"/><path fill="${ink}" fill-rule="evenodd" transform="translate(14 14) scale(.72)" d="${shapes.flower}"/></svg>\n`,
  );
};

const writeMap = async () => {
  const urls = pages.map(({ path }) => `<url><loc>${SITE_URL}${path}</loc></url>`).join('');
  await Bun.write(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>\n`,
  );
};

await Promise.all([writePages(), writeCode(), writeStamps(), writeIcon(), writeMap()]);

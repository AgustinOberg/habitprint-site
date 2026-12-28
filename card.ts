import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { card } from '@/pages/card';
import { LANGS } from '@/pages/document';

/**
 * Takes the pictures that can't be drawn without a browser: the one that a link to the site shows, and the
 * icon for a home screen. They only change when their design does, so the build doesn't take them.
 */

const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

interface PhotoParams {
  html: string;
  file: string;
  width: number;
  height: number;
}

const folder = await mkdtemp(join(tmpdir(), 'habitprint-card-'));

const photograph = async ({ html, file, width, height }: PhotoParams) => {
  const page = join('assets', `${file}.html`);
  await Bun.write(page, html);
  await Bun.$`${CHROME} --headless=new --hide-scrollbars --force-color-profile=srgb --user-data-dir=${join(folder, file)} --window-size=${width},${height} --virtual-time-budget=2000 --screenshot=${join('assets', file)} ${Bun.pathToFileURL(page).href}`.quiet();
  await rm(page);
};

const icon = await Bun.file('assets/icon.svg').text();

await Promise.all([
  ...LANGS.map((lang) =>
    photograph({ html: card(lang), file: `card.${lang}.png`, width: 1200, height: 630 }),
  ),
  photograph({
    // The phone rounds the corners itself.
    html: `<style>body{margin:0}svg{display:block;width:180px}</style>${icon.replace(' rx="22"', '')}`,
    file: 'icon.png',
    width: 180,
    height: 180,
  }),
]);
await rm(folder, { recursive: true });
